// quiz.routes.js - Quiz Management API Routes Template
const express = require('express');
const Quiz = require('../models/Quiz');
const QuizSubmission = require('../models/QuizSubmission');
const Progress = require('../models/Progress');
const { authenticateToken, roleMiddleware } = require('../middleware/auth');
const { validateQuizSubmission } = require('../middleware/validation');

const router = express.Router();

// @route   GET /api/quizzes/:id
// @desc    Get quiz questions for student
// @access  Private (Student)
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    
    if (!quiz) {
      return res.status(404).json({
        success: false,
        error: 'Quiz not found'
      });
    }

    // Check if user has access to this quiz (enrolled in course)
    const progress = await Progress.findOne({
      userId: req.user.userId,
      courseId: quiz.courseId
    });

    if (!progress) {
      return res.status(403).json({
        success: false,
        error: 'Access denied. You are not enrolled in this course.'
      });
    }

    // Remove correct answers from questions for students
    const questionsForStudent = quiz.questions.map(q => ({
      id: q.id,
      type: q.type,
      question: q.question,
      options: q.options,
      points: q.points
    }));

    res.json({
      success: true,
      data: {
        _id: quiz._id,
        title: quiz.title,
        timeLimit: quiz.timeLimit,
        attempts: quiz.attempts,
        passingScore: quiz.passingScore,
        questions: questionsForStudent,
        totalPoints: quiz.questions.reduce((sum, q) => sum + q.points, 0)
      }
    });
  } catch (error) {
    console.error('Quiz fetch error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error fetching quiz'
    });
  }
});

// @route   POST /api/quizzes/:id/submit
// @desc    Submit quiz answers
// @access  Private (Student)
router.post('/:id/submit', authenticateToken, validateQuizSubmission, async (req, res) => {
  try {
    const { answers, timeSpent } = req.body;
    const quizId = req.params.id;
    const userId = req.user.userId;

    // Get quiz with correct answers
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({
        success: false,
        error: 'Quiz not found'
      });
    }

    // Check enrollment
    const progress = await Progress.findOne({
      userId,
      courseId: quiz.courseId
    });

    if (!progress) {
      return res.status(403).json({
        success: false,
        error: 'Access denied. You are not enrolled in this course.'
      });
    }

    // Check attempt limit
    const previousSubmissions = await QuizSubmission.find({
      userId,
      quizId
    });

    if (previousSubmissions.length >= quiz.attempts) {
      return res.status(400).json({
        success: false,
        error: 'Maximum attempts exceeded'
      });
    }

    // Grade the quiz
    const gradingResults = gradeQuiz(quiz.questions, answers);

    // Create submission record
    const submission = new QuizSubmission({
      userId,
      quizId,
      moduleId: quiz.moduleId,
      answers,
      score: gradingResults.score,
      totalPoints: gradingResults.totalPoints,
      passed: gradingResults.score >= quiz.passingScore,
      timeSpent,
      gradingDetails: gradingResults.details,
      submittedAt: new Date()
    });

    await submission.save();

    // Update progress if this is the best score
    const bestScore = Math.max(
      ...previousSubmissions.map(s => s.score),
      gradingResults.score
    );

    await updateModuleProgress(userId, quiz.moduleId, bestScore);

    res.json({
      success: true,
      message: 'Quiz submitted successfully',
      data: {
        score: gradingResults.score,
        totalPoints: gradingResults.totalPoints,
        percentage: Math.round((gradingResults.score / gradingResults.totalPoints) * 100),
        passed: gradingResults.score >= quiz.passingScore,
        passingScore: quiz.passingScore,
        feedback: gradingResults.details,
        attemptsRemaining: quiz.attempts - previousSubmissions.length - 1
      }
    });
  } catch (error) {
    console.error('Quiz submission error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error submitting quiz'
    });
  }
});

// @route   GET /api/quizzes/:id/results
// @desc    Get quiz results for a user
// @access  Private
router.get('/:id/results', authenticateToken, async (req, res) => {
  try {
    const quizId = req.params.id;
    const userId = req.user.userId;

    // For instructors, allow viewing all results with userId query param
    let queryUserId = userId;
    if (req.user.role === 'instructor' || req.user.role === 'admin') {
      queryUserId = req.query.userId || userId;
    }

    const submissions = await QuizSubmission.find({
      userId: queryUserId,
      quizId
    }).sort({ submittedAt: -1 });

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({
        success: false,
        error: 'Quiz not found'
      });
    }

    const results = submissions.map(submission => ({
      attemptNumber: submissions.length - submissions.indexOf(submission),
      score: submission.score,
      totalPoints: submission.totalPoints,
      percentage: Math.round((submission.score / submission.totalPoints) * 100),
      passed: submission.passed,
      timeSpent: submission.timeSpent,
      submittedAt: submission.submittedAt,
      feedback: submission.gradingDetails
    }));

    res.json({
      success: true,
      data: {
        quizTitle: quiz.title,
        passingScore: quiz.passingScore,
        attempts: results,
        bestScore: results.length > 0 ? Math.max(...results.map(r => r.score)) : 0,
        attemptsRemaining: Math.max(0, quiz.attempts - results.length)
      }
    });
  } catch (error) {
    console.error('Quiz results fetch error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error fetching quiz results'
    });
  }
});

// @route   POST /api/quizzes
// @desc    Create a new quiz (Instructor only)
// @access  Private (Instructor/Admin)
router.post('/', authenticateToken, roleMiddleware(['instructor', 'admin']), async (req, res) => {
  try {
    const {
      moduleId,
      title,
      questions,
      timeLimit,
      attempts,
      passingScore
    } = req.body;

    // Validate questions
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Questions are required'
      });
    }

    // Validate each question
    for (const question of questions) {
      if (!question.question || !question.type || !question.correctAnswer) {
        return res.status(400).json({
          success: false,
          error: 'Each question must have question, type, and correctAnswer'
        });
      }
    }

    const quiz = new Quiz({
      moduleId,
      title,
      questions,
      timeLimit: timeLimit || 30,
      attempts: attempts || 3,
      passingScore: passingScore || 80,
      createdBy: req.user.userId
    });

    await quiz.save();

    res.status(201).json({
      success: true,
      message: 'Quiz created successfully',
      data: quiz
    });
  } catch (error) {
    console.error('Quiz creation error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error creating quiz'
    });
  }
});

// @route   PUT /api/quizzes/:id
// @desc    Update quiz (Instructor only)
// @access  Private (Instructor/Admin)
router.put('/:id', authenticateToken, roleMiddleware(['instructor', 'admin']), async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    
    if (!quiz) {
      return res.status(404).json({
        success: false,
        error: 'Quiz not found'
      });
    }

    // Update allowed fields
    const allowedUpdates = ['title', 'questions', 'timeLimit', 'attempts', 'passingScore'];
    const updates = {};

    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const updatedQuiz = await Quiz.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Quiz updated successfully',
      data: updatedQuiz
    });
  } catch (error) {
    console.error('Quiz update error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error updating quiz'
    });
  }
});

// @route   DELETE /api/quizzes/:id
// @desc    Delete quiz (Admin only)
// @access  Private (Admin)
router.delete('/:id', authenticateToken, roleMiddleware(['admin']), async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    
    if (!quiz) {
      return res.status(404).json({
        success: false,
        error: 'Quiz not found'
      });
    }

    // Delete associated submissions
    await QuizSubmission.deleteMany({ quizId: req.params.id });
    
    // Delete quiz
    await Quiz.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Quiz deleted successfully'
    });
  } catch (error) {
    console.error('Quiz deletion error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error deleting quiz'
    });
  }
});

// Helper function to grade quiz answers
function gradeQuiz(questions, userAnswers) {
  let totalScore = 0;
  let totalPoints = 0;
  const details = {};

  questions.forEach(question => {
    const userAnswer = userAnswers[question.id];
    const isCorrect = checkAnswer(question, userAnswer);
    
    totalPoints += question.points;
    if (isCorrect) {
      totalScore += question.points;
    }

    details[question.id] = {
      correct: isCorrect,
      userAnswer,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      points: isCorrect ? question.points : 0
    };
  });

  return {
    score: totalScore,
    totalPoints,
    details
  };
}

// Helper function to check if an answer is correct
function checkAnswer(question, userAnswer) {
  if (!userAnswer) return false;

  switch (question.type) {
    case 'multiple-choice':
      return userAnswer === question.correctAnswer;
    
    case 'multiple-select':
      // For multiple select, compare arrays
      if (!Array.isArray(userAnswer) || !Array.isArray(question.correctAnswer)) {
        return false;
      }
      return userAnswer.sort().join(',') === question.correctAnswer.sort().join(',');
    
    case 'short-answer':
      // Case-insensitive string comparison with trimming
      return userAnswer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();
    
    case 'code':
      // For code questions, you might want more sophisticated checking
      // For now, doing simple string comparison
      return userAnswer.trim() === question.correctAnswer.trim();
    
    default:
      return false;
  }
}

// Helper function to update module progress
async function updateModuleProgress(userId, moduleId, quizScore) {
  try {
    await Progress.updateOne(
      { 
        userId,
        'modules.moduleId': moduleId
      },
      {
        $set: {
          'modules.$.quizScore': quizScore,
          'modules.$.lastUpdated': new Date()
        }
      }
    );
  } catch (error) {
    console.error('Error updating module progress:', error);
  }
}

module.exports = router;
