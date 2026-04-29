// const faceapi = require('face-api.js');
// const canvas = require('canvas');
// const path = require('path');
// const { pool } = require('../config/db');

// const { Canvas, Image, ImageData } = canvas;
// faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

// let modelsLoaded = false;

// async function loadModels() {
//     if (!modelsLoaded) {
//         const modelPath = path.join(__dirname, '../../face_models');

//         await faceapi.nets.ssdMobilenetv1.loadFromDisk(modelPath);
//         await faceapi.nets.faceLandmark68Net.loadFromDisk(modelPath);
//         await faceapi.nets.faceRecognitionNet.loadFromDisk(modelPath);

//         modelsLoaded = true;
//         console.log("Models loaded (mapping)");
//     }
// }

// async function mapFacesToStudents(archive_id, media_path) {
//     try {
//         await loadModels();

//         const fullPath = path.join(__dirname, '../../', media_path);
//         const img = await canvas.loadImage(fullPath);

//         const detections = await faceapi
//             .detectAllFaces(img)
//             .withFaceLandmarks()
//             .withFaceDescriptors();

//         if (!detections.length) {
//             console.log("No faces in image:", archive_id);
//             return;
//         }

//         // sab students embeddings lao
//         const [students] = await pool.execute(`
//             SELECT student_id, embedding FROM student_face_embeddings
//         `);

//         for (const face of detections) {
//             for (const student of students) {
//                 const stored = typeof student.embedding === "string"
//                     ? JSON.parse(student.embedding)
//                     : student.embedding;


//                 const distance = faceapi.euclideanDistance(
//                     face.descriptor,
//                     new Float32Array(stored)
//                 );

//                 console.log("DISTANCE:", distance);

//                 if (distance < 0.6) {
//                     await pool.execute(`
//                         INSERT IGNORE INTO media_face_index (archive_id, student_id)
//                         VALUES (?, ?)
//                     `, [archive_id, student.student_id]);
//                 }
//             }
//         }

//         console.log("Mapping done for archive:", archive_id);

//     } catch (err) {
//         console.error("Mapping error:", err);
//     }
// }

// module.exports = { mapFacesToStudents };




const faceapi = require('face-api.js');
const canvas = require('canvas');
const path = require('path');
const fs = require('fs');
const { pool } = require('../config/db');

const { Canvas, Image, ImageData } = canvas;
faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

let modelsLoaded = false;
const MATCH_THRESHOLD = parseFloat(process.env.FACE_MATCH_THRESHOLD) || 0.6;

async function loadModels() {
    if (!modelsLoaded) {
        const modelPath = path.join(__dirname, '../../face_models');
        
        try {
            await faceapi.nets.ssdMobilenetv1.loadFromDisk(modelPath);
            await faceapi.nets.faceLandmark68Net.loadFromDisk(modelPath);
            await faceapi.nets.faceRecognitionNet.loadFromDisk(modelPath);
            modelsLoaded = true;
            console.log("✅ Face recognition models loaded");
        } catch (err) {
            console.error("❌ Model loading failed:", err.message);
            throw err;
        }
    }
}

async function mapFacesToStudents(archive_id, media_path) {
    const maxRetries = 3;
    let attempt = 0;

    while (attempt < maxRetries) {
        try {
            await loadModels();

            const fullPath = path.join(__dirname, '../../', media_path);
            
            if (!fs.existsSync(fullPath)) {
                console.warn(`⚠️  File not found: ${media_path}`);
                return;
            }

            const img = await canvas.loadImage(fullPath);

            const detections = await faceapi
                .detectAllFaces(img)
                .withFaceLandmarks()
                .withFaceDescriptors();

            if (!detections || detections.length === 0) {
                return;
            }

            const [students] = await pool.execute(`
                SELECT student_id, embedding 
                FROM student_face_embeddings
            `);

            if (students.length === 0) {
                return;
            }

            const matches = [];

            for (const face of detections) {
                for (const student of students) {
                    const stored = typeof student.embedding === "string"
                        ? JSON.parse(student.embedding)
                        : student.embedding;

                    const distance = faceapi.euclideanDistance(
                        face.descriptor,
                        new Float32Array(stored)
                    );

                    if (distance < MATCH_THRESHOLD) {
                        matches.push([archive_id, student.student_id]);
                    }
                }
            }

            // ✅ FIX: Insert one by one with retry logic
            if (matches.length > 0) {
                for (const [archiveId, studentId] of matches) {
                    try {
                        await pool.execute(`
                            INSERT IGNORE INTO media_face_index (archive_id, student_id)
                            VALUES (?, ?)
                        `, [archiveId, studentId]);
                    } catch (insertErr) {
                        if (insertErr.code === 'ER_LOCK_DEADLOCK') {
                            // Retry after small delay
                            await new Promise(resolve => setTimeout(resolve, 100));
                            await pool.execute(`
                                INSERT IGNORE INTO media_face_index (archive_id, student_id)
                                VALUES (?, ?)
                            `, [archiveId, studentId]);
                        }
                    }
                }
                
                console.log(`✅ Archive ${archive_id}: ${matches.length} face(s) matched`);
            }

            return; // Success, exit retry loop

        } catch (err) {
            attempt++;
            
            if (err.code === 'ETIMEDOUT' || err.code === 'ECONNRESET') {
                console.warn(`⚠️  Network error (attempt ${attempt}/${maxRetries}): ${archive_id}`);
                if (attempt < maxRetries) {
                    await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
                    continue;
                }
            }
            
            if (err.code === 'ER_LOCK_DEADLOCK' && attempt < maxRetries) {
                console.warn(`⚠️  Deadlock (attempt ${attempt}/${maxRetries}): ${archive_id}`);
                await new Promise(resolve => setTimeout(resolve, 500 * attempt));
                continue;
            }

            console.error(`❌ Mapping error (archive ${archive_id}):`, err.message);
            return;
        }
    }
}

module.exports = { mapFacesToStudents };