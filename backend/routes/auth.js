const express = require('express');
const router = express.Router();
const {
  register,
  login,
  checkEmail,
  getProfile,
  updateProfile,
  toggleWishlist,
  getAllUsers,
  toggleBlockUser,
  deleteUser
} = require('../controllers/authController');
const { protect, isAdmin } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/check-email', checkEmail);

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.post('/wishlist/:eventId', protect, toggleWishlist);

router.get('/users', protect, isAdmin, getAllUsers);
router.put('/users/:id/block', protect, isAdmin, toggleBlockUser);
router.delete('/users/:id', protect, isAdmin, deleteUser);

module.exports = router;
