/**
 * Utility functions for data validation
 */

// Validate email format
exports.isValidEmail = (email) => {
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(email);
};

// Validate password strength
exports.isStrongPassword = (password) => {
  // At least 6 characters, with at least one uppercase letter, one lowercase letter,
  // one number, and one special character
  const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{6,}$/;
  return passwordRegex.test(password);
};

// Sanitize string input
exports.sanitizeString = (str) => {
  if (!str) return '';
  return str.trim();
};

// Validate MongoDB ObjectId
exports.isValidObjectId = (id) => {
  const objectIdRegex = /^[0-9a-fA-F]{24}$/;
  return objectIdRegex.test(id);
};

// Sanitize filename
exports.sanitizeFilename = (filename) => {
  // Replace characters that are invalid in filenames
  return filename.replace(/[/\\?%*:|"<>]/g, '_');
};

// Truncate text to a specified length
exports.truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};