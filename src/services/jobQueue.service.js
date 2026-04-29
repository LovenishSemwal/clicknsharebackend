const { pool } = require('../config/db');
const { mapFacesToStudents } = require('./faceMapping.service');

const activeJobs = new Set();
const BATCH_SIZE = parseInt(process.env.BATCH_SIZE) || 5; // ✅ Reduced from 10 to 5
const BATCH_DELAY = parseInt(process.env.BATCH_DELAY_MS) || 1000; // ✅ Increased to 1 second

async function queueBackfillJob(student_id) {
    const jobKey = `backfill_${student_id}`;
    
    if (activeJobs.has(jobKey)) {
        console.log(`⏭️  Job already running for student ${student_id}`);
        return;
    }

    activeJobs.add(jobKey);
    console.log(`🚀 Starting backfill for student ${student_id}`);
    
    processBackfill(student_id).finally(() => {
        activeJobs.delete(jobKey);
        console.log(`✅ Backfill completed for student ${student_id}`);
    });
}

async function processBackfill(student_id) {
    try {
        const [photos] = await pool.execute(`
            SELECT archive_id, media_path 
            FROM school_archive
            WHERE media_type='image'
            ORDER BY created_at DESC
        `);

        if (photos.length === 0) {
            console.log(`ℹ️  No photos to process for student ${student_id}`);
            return;
        }

        console.log(`📸 Total photos to scan: ${photos.length}`);
        
        for (let i = 0; i < photos.length; i += BATCH_SIZE) {
            const batch = photos.slice(i, i + BATCH_SIZE);
            
            // ✅ SEQUENTIAL processing instead of parallel (prevents deadlocks)
            for (const p of batch) {
                try {
                    await mapFacesToStudents(p.archive_id, p.media_path);
                } catch (err) {
                    console.error(`❌ Failed: ${p.archive_id}`, err.message);
                }
            }

            const processed = Math.min(i + BATCH_SIZE, photos.length);
            console.log(`📊 Progress: ${processed}/${photos.length} (${Math.round(processed/photos.length*100)}%)`);
            
            if (i + BATCH_SIZE < photos.length) {
                await new Promise(resolve => setTimeout(resolve, BATCH_DELAY));
            }
        }

    } catch (err) {
        console.error(`❌ Backfill failed for student ${student_id}:`, err.message);
    }
}

process.on('SIGTERM', () => {
    console.log('🛑 Clearing active jobs...');
    activeJobs.clear();
});

module.exports = { queueBackfillJob };