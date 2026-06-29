require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/blogs', require('./routes/blogs'));
app.use('/api/testimonials', require('./routes/testimonials'));

// Serve Frontend Static files
app.use(express.static(path.join(__dirname, '../frontend')));

// SPA fallback: Route all non-API requests to index.html
app.get('*', (req, res) => {
  if (req.originalUrl.startsWith('/api') || req.originalUrl.includes('.')) {
    return res.status(404).json({ success: false, message: 'Resource not found' });
  }
  res.sendFile(path.resolve(__dirname, '../frontend', 'index.html'));
});

// Port configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`FRESCOR Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
