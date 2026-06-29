const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Event category is required'],
    trim: true,
    enum: ['Wedding', 'Birthday', 'Corporate', 'Cultural', 'Entertainment', 'Festival']
  },
  description: {
    type: String,
    required: [true, 'Event description is required']
  },
  price: {
    type: Number,
    required: [true, 'Event starting price is required']
  },
  image: {
    type: String,
    default: ''
  },
  video: {
    type: String,
    default: ''
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Event', eventSchema);
