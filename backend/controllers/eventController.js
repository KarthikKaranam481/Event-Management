const Event = require('../models/Event');
const fs = require('fs');
const path = require('path');

exports.getAllEvents = async (req, res) => {
  try {
    const { category, search, organizer } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    if (organizer) {
      query.organizer = organizer;
    }

    const events = await Event.find(query).populate('organizer', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, count: events.length, events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    res.json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const { title, category, description, price } = req.body;

    let imagePath = '';
    let videoPath = '';

    if (req.files) {
      if (req.files.image && req.files.image[0]) {
        imagePath = `/uploads/${req.files.image[0].filename}`;
      }
      if (req.files.video && req.files.video[0]) {
        videoPath = `/uploads/${req.files.video[0].filename}`;
      }
    }

    const event = await Event.create({
      title,
      category,
      description,
      price: Number(price),
      image: imagePath,
      video: videoPath,
      organizer: req.user._id
    });

    res.status(201).json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    if (req.user.role !== 'admin' && (!event.organizer || event.organizer.toString() !== req.user._id.toString())) {
      return res.status(403).json({ success: false, message: 'Access denied: You are not authorized to update this event' });
    }

    const { title, category, description, price } = req.body;

    event.title = title || event.title;
    event.category = category || event.category;
    event.description = description || event.description;
    event.price = price ? Number(price) : event.price;

    if (req.files) {
      if (req.files.image && req.files.image[0]) {
        if (event.image) {
          const oldPath = path.join(__dirname, '..', event.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        event.image = `/uploads/${req.files.image[0].filename}`;
      }

      if (req.files.video && req.files.video[0]) {
        if (event.video) {
          const oldPath = path.join(__dirname, '..', event.video);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        event.video = `/uploads/${req.files.video[0].filename}`;
      }
    }

    const updatedEvent = await event.save();
    res.json({ success: true, event: updatedEvent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    if (req.user.role !== 'admin' && (!event.organizer || event.organizer.toString() !== req.user._id.toString())) {
      return res.status(403).json({ success: false, message: 'Access denied: You are not authorized to delete this event' });
    }

    if (event.image) {
      const imgPath = path.join(__dirname, '..', event.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    if (event.video) {
      const vidPath = path.join(__dirname, '..', event.video);
      if (fs.existsSync(vidPath)) fs.unlinkSync(vidPath);
    }

    await Event.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
