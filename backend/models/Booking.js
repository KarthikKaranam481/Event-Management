const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: false
  },
  eventType: {
    type: String,
    required: [true, 'Event type is required']
  },
  venue: {
    type: String,
    required: [true, 'Venue is required']
  },
  date: {
    type: Date,
    required: [true, 'Event date is required']
  },
  guests: {
    type: Number,
    required: [true, 'Guest count is required']
  },
  budget: {
    type: Number,
    required: [true, 'Budget is required']
  },
  requirements: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'completed'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Booking', bookingSchema);
