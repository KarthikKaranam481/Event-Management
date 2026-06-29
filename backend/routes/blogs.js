const express = require('express');
const router = express.Router();
const { getBlogs, getBlogById, createBlog, deleteBlog } = require('../controllers/blogController');
const { protect, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getBlogs);
router.get('/:id', getBlogById);
router.post('/', protect, isAdmin, upload.single('image'), createBlog);
router.delete('/:id', protect, isAdmin, deleteBlog);

module.exports = router;
