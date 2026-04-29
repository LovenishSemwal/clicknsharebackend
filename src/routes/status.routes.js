const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

router.get('/stats', async (req, res) => {
    try {
        const [totalPhotos] = await pool.execute(
            'SELECT COUNT(*) as count FROM school_archive WHERE media_type="image"'
        );
        
        const [enrolledStudents] = await pool.execute(
            'SELECT COUNT(*) as count FROM student_face_embeddings'
        );
        
        const [totalMatches] = await pool.execute(
            'SELECT COUNT(*) as count FROM media_face_index'
        );

        res.json({
            total_photos: totalPhotos[0].count,
            enrolled_students: enrolledStudents[0].count,
            total_matches: totalMatches[0].count,
            server_time: new Date()
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;