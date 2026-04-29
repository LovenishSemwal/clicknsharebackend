const express = require('express');
const router = express.Router();
const { getMyPhotos } = require('../controllers/studentGallery.controller');

router.get('/:student_id', getMyPhotos);

module.exports = router;
