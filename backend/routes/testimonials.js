const express = require('express');
const router = express.Router();
const {
  getApprovedTestimonials,
  getAllTestimonialsAdmin,
  submitTestimonial,
  approveTestimonial,
  deleteTestimonial
} = require('../controllers/testimonialController');
const { protect, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getApprovedTestimonials);
router.get('/admin', protect, isAdmin, getAllTestimonialsAdmin);
router.post('/', upload.single('image'), submitTestimonial);
router.put('/:id/approve', protect, isAdmin, approveTestimonial);
router.delete('/:id', protect, isAdmin, deleteTestimonial);

module.exports = router;
