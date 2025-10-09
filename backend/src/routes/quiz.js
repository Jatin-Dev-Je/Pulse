const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quiz');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

// Generate a new quiz
router.post('/generate', quizController.generateQuiz);

// Get all user's quizzes
router.get('/list', quizController.getQuizzes);

// Get a single quiz by ID
router.get('/:id', quizController.getQuiz);

// Submit quiz answers
router.post('/:id/submit', quizController.submitQuiz);

// Get quiz results
router.get('/:id/results', quizController.getQuizResults);

module.exports = router;