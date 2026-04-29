const https = require('https');
const fs = require('fs');
const path = require('path');

const models = [
    'ssd_mobilenetv1_model-shard1',
    'ssd_mobilenetv1_model-shard2',
    'ssd_mobilenetv1_model-weights_manifest.json',
    'face_landmark_68_model-shard1',
    'face_landmark_68_model-weights_manifest.json',
    'face_recognition_model-shard1',
    'face_recognition_model-shard2',
    'face_recognition_model-weights_manifest.json'
];

const dir = path.join(__dirname, 'face_models');

if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
}

function download(file) {
    return new Promise((resolve, reject) => {
        const url = `https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/${file}`;
        const filePath = path.join(dir, file);

        const fileStream = fs.createWriteStream(filePath);

        https.get(url, (response) => {
            if (response.statusCode !== 200) {
                console.log(`❌ Failed: ${file}`);
                return resolve();
            }

            response.pipe(fileStream);

            fileStream.on('finish', () => {
                fileStream.close();
                console.log(`✅ ${file}`);
                resolve();
            });
        }).on('error', (err) => {
            console.log(`❌ Error: ${file}`);
            resolve();
        });
    });
}

async function start() {
    console.log('Downloading models...');
    for (let file of models) {
        await download(file);
    }
    console.log('DONE');
}

start();
