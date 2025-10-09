const Quiz = require('../models/Quiz');
const Document = require('../models/Document');
const aiService = require('../services/ai');
const { catchAsync } = require('../utils/errors');

// @desc    Generate a new quiz
// @route   POST /api/quiz/generate
// @access  Private
exports.generateQuiz = catchAsync(async (req, res) => {
  const { documentId, topic = 'general', difficulty = 'medium', questionCount = 5 } = req.body;

  // Check if document exists and belongs to the user
  const document = await Document.findOne({
    _id: documentId,
    userId: req.user.id,
  });

  if (!document) {
    return res.status(404).json({
      success: false,
      message: 'Document not found',
    });
  }

  if (!document.isProcessed) {
    return res.status(400).json({
      success: false,
      message: 'Document is still being processed',
      status: document.processingStatus,
    });
  }

  // Generate quiz questions using AI service
  const questions = await aiService.generateQuiz(documentId, {
    topic,
    difficulty,
    questionCount: parseInt(questionCount),
  });

  // Create new quiz
  const quiz = await Quiz.create({
    userId: req.user.id,
    documentId,
    title: `${document.title} - ${topic} Quiz`,
    settings: {
      topic,
      difficulty,
      questionCount: questions.length,
    },
    questions,
  });

  res.status(201).json({
    success: true,
    quiz: {
      id: quiz._id,
      title: quiz.title,
      settings: quiz.settings,
      questions: quiz.questions.map(({ id, prompt }) => ({ id, prompt })), // Don't send answers yet
      createdAt: quiz.createdAt,
    },
  });
});

// @desc    Get all user's quizzes
// @route   GET /api/quiz/list
// @access  Private
exports.getQuizzes = catchAsync(async (req, res) => {
  const quizzes = await Quiz.find({ userId: req.user.id })
    .sort({ createdAt: -1 })
    .select('_id title settings completedAt createdAt score')
    .populate('documentId', 'title');

  res.status(200).json({
    success: true,
    count: quizzes.length,
    quizzes: quizzes.map((quiz) => ({
      id: quiz._id,
      title: quiz.title,
      document: quiz.documentId ? { id: quiz.documentId._id, title: quiz.documentId.title } : null,
      settings: quiz.settings,
      score: quiz.score,
      questionCount: quiz.settings.questionCount,
      isCompleted: !!quiz.completedAt,
      createdAt: quiz.createdAt,
    })),
  });
});

// @desc    Get a single quiz by ID
// @route   GET /api/quiz/:id
// @access  Private
exports.getQuiz = catchAsync(async (req, res) => {
  const quiz = await Quiz.findOne({
    _id: req.params.id,
    userId: req.user.id,
  }).populate('documentId', 'title');

  if (!quiz) {
    return res.status(404).json({
      success: false,
      message: 'Quiz not found',
    });
  }

  res.status(200).json({
    success: true,
    quiz: {
      id: quiz._id,
      title: quiz.title,
      document: quiz.documentId ? { id: quiz.documentId._id, title: quiz.documentId.title } : null,
      settings: quiz.settings,
      questions: quiz.questions.map(({ id, prompt }) => ({ id, prompt })), // Don't send answers if not completed
      isCompleted: !!quiz.completedAt,
      createdAt: quiz.createdAt,
    },
  });
});

// @desc    Submit quiz answers
// @route   POST /api/quiz/:id/submit
// @access  Private
exports.submitQuiz = catchAsync(async (req, res) => {
  const { answers } = req.body;
  
  if (!answers || typeof answers !== 'object') {
    return res.status(400).json({
      success: false,
      message: 'Answers must be provided as an object',
    });
  }

  const quiz = await Quiz.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });

  if (!quiz) {
    return res.status(404).json({
      success: false,
      message: 'Quiz not found',
    });
  }

  if (quiz.completedAt) {
    return res.status(400).json({
      success: false,
      message: 'Quiz has already been submitted',
    });
  }

  // Evaluate answers
  const correctCount = quiz.evaluate(answers);
  await quiz.save();

  res.status(200).json({
    success: true,
    result: {
      score: correctCount,
      total: quiz.questions.length,
      percentage: (correctCount / quiz.questions.length) * 100,
    },
  });
});

// @desc    Get quiz results
// @route   GET /api/quiz/:id/results
// @access  Private
exports.getQuizResults = catchAsync(async (req, res) => {
  const quiz = await Quiz.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });

  if (!quiz) {
    return res.status(404).json({
      success: false,
      message: 'Quiz not found',
    });
  }

  if (!quiz.completedAt) {
    return res.status(400).json({
      success: false,
      message: 'Quiz has not been completed yet',
    });
  }

  res.status(200).json({
    success: true,
    result: {
      score: quiz.score,
      total: quiz.questions.length,
      percentage: (quiz.score / quiz.questions.length) * 100,
      questions: quiz.questions.map((q) => ({
        id: q.id,
        prompt: q.prompt,
        answer: q.answer,
        userAnswer: q.userAnswer,
        isCorrect: q.isCorrect,
      })),
      completedAt: quiz.completedAt,
    },
  });
});