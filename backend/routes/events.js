const express = require('express');
const router = express.Router();
const {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
} = require('../controllers/eventController');
const { protect, isOrganizer } = require('../middleware/auth');
const upload = require('../middleware/upload');

const eventUploads = upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'video', maxCount: 1 }
]);

router.get('/', getAllEvents);
router.get('/:id', getEventById);

router.post('/', protect, isOrganizer, eventUploads, createEvent);
router.put('/:id', protect, isOrganizer, eventUploads, updateEvent);
router.delete('/:id', protect, isOrganizer, deleteEvent);

module.exports = router;
