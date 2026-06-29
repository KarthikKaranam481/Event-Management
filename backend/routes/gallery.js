const express = require('express');
const router = express.Router();
const { getGallery, addGalleryItem, deleteGalleryItem } = require('../controllers/galleryController');
const { protect, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getGallery);
router.post('/', protect, isAdmin, upload.single('image'), addGalleryItem);
router.delete('/:id', protect, isAdmin, deleteGalleryItem);

module.exports = router;
