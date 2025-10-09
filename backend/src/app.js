const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const path = require('path');
const passport = require('./config/passport');

// Initialize services
const redisService = require('./services/redis');

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require('./routes/auth');
const pdfRoutes = require('./routes/pdf');
const quizRoutes = require('./routes/quiz');
const chatRoutes = require('./routes/chat');

// Import middleware
const errorHandler = require('./middleware/errorHandler');

// Import Swagger
const swagger = require('./config/swagger');

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize Passport
app.use(passport.initialize());

// Static files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Swagger API Documentation
app.use('/api-docs', swagger.serve, swagger.setup);

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/pdf', pdfRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/chat', chatRoutes);

// Health check route
app.get('/health', async (req, res) => {
  try {
    // Get Redis status including ping test
    const redisPing = await redisService.ping().catch(() => false);
    
    res.status(200).json({ 
      status: 'ok', 
      message: 'Server is running',
      environment: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString(),
      redis: {
        ...redisService.getStatus(),
        ping: redisPing
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Health check failed',
      error: error.message
    });
  }
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;