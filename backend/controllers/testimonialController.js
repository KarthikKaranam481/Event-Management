const Testimonial = require('../models/Testimonial');
const fs = require('fs');
const path = require('path');

exports.getApprovedTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ status: 'approved' }).sort({ createdAt: -1 });
    res.json({ success: true, count: testimonials.length, testimonials });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllTestimonialsAdmin = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({}).sort({ createdAt: -1 });
    res.json({ success: true, count: testimonials.length, testimonials });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.submitTestimonial = async (req, res) => {
  try {
    const { name, rating, review } = req.body;
    let imagePath = '';

    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    const testimonial = await Testimonial.create({
      name,
      rating: Number(rating),
      review,
      image: imagePath,
      status: 'pending'
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your testimonial has been submitted for review.',
      testimonial
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.approveTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) return res.status(404).json({ success: false, message: 'Testimonial not found' });

    testimonial.status = 'approved';
    await testimonial.save();

    res.json({ success: true, message: 'Testimonial approved successfully', testimonial });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) return res.status(404).json({ success: false, message: 'Testimonial not found' });

    if (testimonial.image && testimonial.image.startsWith('/uploads/')) {
      const imgPath = path.join(__dirname, '..', testimonial.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Testimonial deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
