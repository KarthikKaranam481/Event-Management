const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
  getOrganizerBookings
} = require('../controllers/bookingController');
const { protect, isAdmin, isOrganizer } = require('../middleware/auth');

router.post('/', protect, createBooking);
router.get('/my-bookings', protect, getMyBookings);

router.get('/organizer', protect, isOrganizer, getOrganizerBookings);
router.put('/:id/status', protect, isOrganizer, updateBookingStatus);

router.get('/', protect, isAdmin, getAllBookings);
router.delete('/:id', protect, isAdmin, deleteBooking);

module.exports = router;
