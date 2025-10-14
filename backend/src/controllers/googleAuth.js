const { google } = require('../config/env');
const jwt = require('jsonwebtoken');
const { jwtSecret, jwtExpiry } = require('../config/env');
const User = require('../models/User');
const { catchAsync } = require('../utils/errors');

// Helper function for handling Google OAuth callback
exports.googleCallback = catchAsync(async (req, res) => {
  // req.user is populated by Passport after successful authentication
  if (!req.user) {
    return res.redirect(`${google.frontendCallbackURL}?error=authentication_failed`);
  }

  // Generate JWT token
  const token = jwt.sign({ id: req.user._id }, jwtSecret, {
    expiresIn: jwtExpiry,
  });

  // Get the redirectTo path from session if it exists
  const redirectTo = req.session?.redirectTo || '/dashboard';
  
  // Clear the session to prevent redirect leaks
  if (req.session) {
    delete req.session.redirectTo;
  }

  // Redirect to the frontend with token and redirectTo parameter
  res.redirect(`${google.frontendCallbackURL}?token=${token}&redirectTo=${encodeURIComponent(redirectTo)}`);
});

// Verify Google token from frontend (for mobile/SPA flows)
exports.googleTokenVerify = catchAsync(async (req, res) => {
  const { token } = req.body;
  
  if (!token) {
    return res.status(400).json({
      success: false,
      message: 'Token is required'
    });
  }

  // Here you would verify the token using Google's API
  // This is a placeholder for the actual verification
  
  // For now we'll just return an error
  return res.status(501).json({
    success: false,
    message: 'Direct token verification not implemented yet'
  });

  // After verification, you would:
  // 1. Extract user info from the verified token
  // 2. Find or create user in database
  // 3. Generate JWT token
  // 4. Return token and user info
});