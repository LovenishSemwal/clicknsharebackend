const faceapi = require('face-api.js');
const canvas = require('canvas');
const path = require('path');
const { pool } = require('../config/db');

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
    }
}

exports.identifyStudent = async (req, res) => {
    try {
        await loadModels();

        const imgPath = path.join(__dirname, '../../uploads/temp', req.file.filename);
        const img = await canvas.loadImage(imgPath);

        const detection = await faceapi
            .detectSingleFace(img)
            .withFaceLandmarks()
            .withFaceDescriptor();

        if (!detection) {
            return res.json({ success: false });
        }

        const [students] = await pool.execute(`
            SELECT student_id, embedding FROM student_face_embeddings
        `);

        let bestMatch = null;
        let bestDistance = 1;

        for (const s of students) {
            const stored = typeof s.embedding === "string"
                ? JSON.parse(s.embedding)
                : s.embedding;


            const distance = faceapi.euclideanDistance(
                detection.descriptor,
                new Float32Array(stored)
            );

            if (distance < bestDistance) {
                bestDistance = distance;
                bestMatch = s.student_id;
            }
        }

        if (bestDistance > 0.6) {
            return res.json({ success: false });
        }

        res.json({
            success: true,
            student_id: bestMatch
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};