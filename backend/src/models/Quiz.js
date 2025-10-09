const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Document',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Quiz title is required'],
      trim: true,
    },
    settings: {
      topic: {
        type: String,
        default: 'General',
      },
      difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium',
      },
      questionCount: {
        type: Number,
        default: 5,
        min: [1, 'Quiz must have at least 1 question'],
        max: [20, 'Quiz cannot have more than 20 questions'],
      },
    },
    questions: [
      {
        id: String,
        prompt: String,
        answer: String,
        userAnswer: {
          type: String,
          default: '',
        },
        isCorrect: {
          type: Boolean,
          default: false,
        },
      },
    ],
    score: {
      type: Number,
      default: 0,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual property for calculating score percentage
quizSchema.virtual('scorePercentage').get(function () {
  if (!this.questions.length) return 0;
  return (this.score / this.questions.length) * 100;
});

// Method to evaluate quiz answers
quizSchema.methods.evaluate = function (answers) {
  let correctCount = 0;
  
  this.questions.forEach((question, index) => {
    const userAnswer = answers[question.id];
    
    if (userAnswer) {
      question.userAnswer = userAnswer;
      // Simple string matching for now - could be improved with AI evaluation
      const isCorrect = userAnswer.toLowerCase().trim() === question.answer.toLowerCase().trim();
      question.isCorrect = isCorrect;
      
      if (isCorrect) {
        correctCount++;
      }
    }
  });
  
  this.score = correctCount;
  this.completedAt = new Date();
  
  return correctCount;
};

const Quiz = mongoose.model('Quiz', quizSchema);

module.exports = Quiz;