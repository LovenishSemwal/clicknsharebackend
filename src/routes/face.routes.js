// const express = require('express');
// const router = express.Router();
// const multer = require('multer');

// const { enrollFace } = require('../controllers/faceEnroll.controller');
// const { identifyStudent } = require('../controllers/faceIdentify.controller');

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => cb(null, 'uploads/temp/'),
//     filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
// });

// const upload = multer({ storage });

// router.post('/enroll', upload.single('face'), enrollFace);
// router.post('/identify', upload.single('face'), identifyStudent);

// module.exports = router;



const express = require('express');
const router = express.Router();
const multer = require('multer');

const { enrollFace, checkEnrollment } = require('../controllers/faceEnroll.controller');
const { identifyStudent } = require('../controllers/faceIdentify.controller');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/temp/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

router.post('/enroll', upload.single('face'), enrollFace);
router.post('/identify', upload.single('face'), identifyStudent);
router.get('/check/:student_id', checkEnrollment);

module.exports = router;