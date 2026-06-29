const Booking = require('../models/Booking');
const Event = require('../models/Event');

const generateBookingId = async () => {
  const year = new Date().getFullYear();
  let bookingId;
  let isUnique = false;

  while (!isUnique) {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    bookingId = `FR-${year}-${randomNum}`;
    
    const existing = await Booking.findOne({ bookingId });
    if (!existing) {
      isUnique = true;
    }
  }
  return bookingId;
};

exports.createBooking = async (req, res) => {
  try {
    const { eventId, eventType, venue, date, guests, budget, requirements } = req.body;
    const bookingId = await generateBookingId();

    const booking = await Booking.create({
      bookingId,
      userId: req.user._id,
      eventId: eventId || null,
      eventType,
      venue,
      date: new Date(date),
      guests: Number(guests),
      budget: Number(budget),
      requirements: requirements || '',
      status: 'pending'
    });

    res.status(201).json({
      success: true,
      message: 'Booking request submitted successfully! Pending confirmation.',
      booking
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate('eventId')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate('userId', 'name email phone')
      .populate('eventId')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'approved', 'rejected', 'completed'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (req.user.role !== 'admin') {
      const isAuthorized = await Event.exists({
        $or: [
          { _id: booking.eventId, organizer: req.user._id },
          { category: booking.eventType, organizer: req.user._id }
        ]
      });
      if (!isAuthorized) {
        return res.status(403).json({ success: false, message: 'Access denied: You are not authorized to update this booking' });
      }
    }

    booking.status = status;
    await booking.save();

    res.json({
      success: true,
      message: `Booking status updated to ${status}`,
      booking
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getOrganizerBookings = async (req, res) => {
  try {
    const myEvents = await Event.find({ organizer: req.user._id });
    const myEventIds = myEvents.map(e => e._id);
    const myCategories = [...new Set(myEvents.map(e => e.category))];

    const bookings = await Booking.find({
      $or: [
        { eventId: { $in: myEventIds } },
        { eventType: { $in: myCategories } }
      ]
    })
    .populate('userId', 'name email phone')
    .populate('eventId')
    .sort({ createdAt: -1 });

    res.json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
