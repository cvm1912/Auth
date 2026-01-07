const express  = require('express');
const router = express.Router();
const uploadImage  = require('../controllers/image.js');
const imageUploadMiddleware  = require('../middleware/image-upload.js')
const authMiddleware = require('../middleware/auth-middlware.js');

router.post('/upload', authMiddleware, imageUploadMiddleware.single('image'), uploadImage);

module.exports = router