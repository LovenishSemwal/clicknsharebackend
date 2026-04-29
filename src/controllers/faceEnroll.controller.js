// const faceapi = require('face-api.js');
// const canvas = require('canvas');
// const path = require('path');
// const { pool } = require('../config/db');
// const { mapFacesToStudents } = require('../services/faceMapping.service');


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
//         console.log("Models loaded (enroll)");
//     }
// }

// exports.enrollFace = async (req, res) => {
//     try {
//         const { student_id } = req.body;

//         if (!req.file) {
//             return res.status(400).json({ error: "Face image required" });
//         }

//         await loadModels();

//         const imgPath = path.join(__dirname, '../../uploads/temp', req.file.filename);
//         const img = await canvas.loadImage(imgPath);

//         const detection = await faceapi
//             .detectSingleFace(img)
//             .withFaceLandmarks()
//             .withFaceDescriptor();

//         if (!detection) {
//             return res.json({ success: false });
//         }

//         const embedding = JSON.stringify(Array.from(detection.descriptor));

//         await pool.execute(`
//             INSERT INTO student_face_embeddings (student_id, embedding)
//             VALUES (?, ?)
//         `, [student_id, embedding]);

//         // 🔥 BACKFILL OLD PHOTOS
//         const [photos] = await pool.execute(`
//             SELECT archive_id, media_path FROM school_archive
//             WHERE media_type='image'
//         `);

//         for (const p of photos) {
//             await mapFacesToStudents(p.archive_id, p.media_path);
//         }

//         res.json({ success: true, message: "Face enrolled + old photos mapped" });

//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };




// Added Get API for login

// const faceapi = require('face-api.js');
// const canvas = require('canvas');
// const path = require('path');
// const { pool } = require('../config/db');
// const { queueBackfillJob } = require('../services/jobQueue.service');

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
//         console.log("✅ Models loaded (enroll)");
//     }
// }

// exports.enrollFace = async (req, res) => {
//     try {
//         const { student_id } = req.body;

//         if (!req.file) {
//             return res.status(400).json({ error: "Face image required" });
//         }

//         await loadModels();

//         const imgPath = path.join(__dirname, '../../uploads/temp', req.file.filename);
//         const img = await canvas.loadImage(imgPath);

//         const detection = await faceapi
//             .detectSingleFace(img)
//             .withFaceLandmarks()
//             .withFaceDescriptor();

//         if (!detection) {
//             return res.json({ success: false, message: "No face detected" });
//         }

//         const embedding = JSON.stringify(Array.from(detection.descriptor));

//         await pool.execute(`
//             INSERT INTO student_face_embeddings (student_id, embedding)
//             VALUES (?, ?)
//             ON DUPLICATE KEY UPDATE embedding = VALUES(embedding)
//         `, [student_id, embedding]);

//         // ✅ Background job start (non-blocking)
//         queueBackfillJob(student_id);

//         res.json({ 
//             success: true, 
//             message: "Face enrolled successfully. Photos are being matched in background." 
//         });

//     } catch (err) {
//         console.error("❌ Enroll error:", err);
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.checkEnrollment = async (req, res) => {
//     try {
//         const { student_id } = req.params;

//         const [rows] = await pool.execute(
//             `SELECT student_id FROM student_face_embeddings WHERE student_id = ? LIMIT 1`,
//             [student_id]
//         );

//         res.json({ enrolled: rows.length > 0 });

//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };





// changed the api to show the profile screen

const faceapi = require('face-api.js');
const canvas = require('canvas');
const path = require('path');
const fs = require('fs');
const { pool } = require('../config/db');
const { queueBackfillJob } = require('../services/jobQueue.service');

const { Canvas, Image, ImageData } = canvas;
faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

let modelsLoaded = false;

async function loadModels() {
    if (!modelsLoaded) {
        const modelPath = path.join(__dirname, '../../face_models');
        await faceapi.nets.ssdMobilenetv1.loadFromDisk(modelPath);
        await faceapi.nets.faceLandmark68Net.loadFromDisk(modelPath);
        await faceapi.nets.faceRecognitionNet.loadFromDisk(modelPath);
        modelsLoaded = true;
        console.log("✅ Models loaded (enroll)");
    }
}

exports.enrollFace = async (req, res) => {
    try {
        const { student_id } = req.body;

        if (!req.file) {
            return res.status(400).json({ error: "Face image required" });
        }

        await loadModels();

        const tempPath = path.join(__dirname, '../../uploads/temp', req.file.filename);
        const img = await canvas.loadImage(tempPath);

        const detection = await faceapi
            .detectSingleFace(img)
            .withFaceLandmarks()
            .withFaceDescriptor();

        if (!detection) {
            return res.json({ success: false, message: "No face detected" });
        }

        const embedding = JSON.stringify(Array.from(detection.descriptor));

        // ✅ faces/ folder create karo agar exist nahi karta
        const facesDir = path.join(__dirname, '../../uploads/faces');
        if (!fs.existsSync(facesDir)) {
            fs.mkdirSync(facesDir, { recursive: true });
        }

        // ✅ Image permanently save karo
        const fileName = `student_${student_id}.jpg`;
        const permanentPath = path.join(facesDir, fileName);
        fs.copyFileSync(tempPath, permanentPath);

        const faceImageUrl = `/uploads/faces/${fileName}`;

        // ✅ Embedding + image URL dono save karo
        await pool.execute(`
            INSERT INTO student_face_embeddings (student_id, embedding, face_image_url)
            VALUES (?, ?, ?)
            ON DUPLICATE KEY UPDATE 
                embedding = VALUES(embedding),
                face_image_url = VALUES(face_image_url)
        `, [student_id, embedding, faceImageUrl]);

        queueBackfillJob(student_id);

        res.json({
            success: true,
            message: "Face enrolled successfully. Photos are being matched in background."
        });

    } catch (err) {
        console.error("❌ Enroll error:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.checkEnrollment = async (req, res) => {
    try {
        const { student_id } = req.params;

        const [rows] = await pool.execute(
            `SELECT student_id FROM student_face_embeddings WHERE student_id = ? LIMIT 1`,
            [student_id]
        );

        res.json({ enrolled: rows.length > 0 });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};