// Progress.model.js - MongoDB Progress Tracking Schema
const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: [true, 'Course ID is required']
  },
  
  enrollmentDate: {
    type: Date,
    required: [true, 'Enrollment date is required'],
    default: Date.now
  },
  
  completionStatus: {
    type: String,
    enum: ['not_started', 'in_progress', 'completed', 'dropped'],
    default: 'not_started'
  },
  
  overallProgress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  
  completedAt: {
    type: Date,
    default: null
  },
  
  lastAccessedAt: {
    type: Date,
    default: Date.now
  },
  
  totalTimeSpent: {
    type: Number, // in minutes
    default: 0,
    min: 0
  },
  
  modules: [{
    moduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Module',
      required: true
    },
    status: {
      type: String,
      enum: ['not_started', 'current', 'completed', 'locked'],
      default: 'locked'
    },
    startedAt: {
      type: Date,
      default: null
    },
    completedAt: {
      type: Date,
      default: null
    },
    completedLessons: [{
      lessonId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
      },
      completedAt: {
        type: Date,
        default: Date.now
      },
      timeSpent: {
        type: Number, // in minutes
        default: 0
      }
    }],
    totalLessons: {
      type: Number,
      required: true,
      min: 1
    },
    progressPercentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    quizScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null
    },
    quizAttempts: {
      type: Number,
      default: 0,
      min: 0
    },
    timeSpent: {
      type: Number, // in minutes
      default: 0,
      min: 0
    },
    lastAccessedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  assignments: [{
    assignmentId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    status: {
      type: String,
      enum: ['not_submitted', 'submitted', 'graded', 'returned'],
      default: 'not_submitted'
    },
    submittedAt: {
      type: Date,
      default: null
    },
    grade: {
      type: Number,
      min: 0,
      max: 100,
      default: null
    },
    attempts: {
      type: Number,
      default: 0,
      min: 0
    }
  }],
  
  currentModule: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Module',
    default: null
  },
  
  currentLesson: {
    type: mongoose.Schema.Types.ObjectId,
    default: null
  },
  
  certificates: [{
    certificateId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    earnedAt: {
      type: Date,
      default: Date.now
    },
    type: {
      type: String,
      enum: ['completion', 'achievement', 'excellence'],
      required: true
    }
  }],
  
  notes: [{
    lessonId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    content: {
      type: String,
      maxlength: [2000, 'Note content cannot exceed 2000 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  bookmarks: [{
    lessonId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    timestamp: {
      type: Number, // for video bookmarks
      default: 0
    },
    note: {
      type: String,
      maxlength: [500, 'Bookmark note cannot exceed 500 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  streaks: {
    current: {
      type: Number,
      default: 0
    },
    longest: {
      type: Number,
      default: 0
    },
    lastActivityDate: {
      type: Date,
      default: null
    }
  },
  
  preferences: {
    emailNotifications: {
      type: Boolean,
      default: true
    },
    reminderFrequency: {
      type: String,
      enum: ['daily', 'weekly', 'never'],
      default: 'weekly'
    },
    autoplay: {
      type: Boolean,
      default: true
    }
  }
}, {
  timestamps: true
});

// Compound indexes for performance
progressSchema.index({ userId: 1, courseId: 1 }, { unique: true });
progressSchema.index({ courseId: 1, completionStatus: 1 });
progressSchema.index({ userId: 1, lastAccessedAt: -1 });
progressSchema.index({ 'modules.moduleId': 1 });

// Virtual for completion percentage
progressSchema.virtual('completionPercentage').get(function() {
  if (this.modules.length === 0) return 0;
  
  const completedModules = this.modules.filter(m => m.status === 'completed').length;
  return Math.round((completedModules / this.modules.length) * 100);
});

// Virtual for estimated completion date
progressSchema.virtual('estimatedCompletionDate').get(function() {
  if (this.overallProgress === 0) return null;
  
  const remainingProgress = 100 - this.overallProgress;
  const dailyProgress = this.calculateDailyProgress();
  
  if (dailyProgress <= 0) return null;
  
  const daysToComplete = remainingProgress / dailyProgress;
  const estimatedDate = new Date();
  estimatedDate.setDate(estimatedDate.getDate() + Math.ceil(daysToComplete));
  
  return estimatedDate;
});

// Pre-save middleware to update overall progress
progressSchema.pre('save', function(next) {
  this.updateOverallProgress();
  this.updateStreaks();
  next();
});

// Method to update overall progress
progressSchema.methods.updateOverallProgress = function() {
  if (this.modules.length === 0) {
    this.overallProgress = 0;
    return;
  }
  
  const totalProgress = this.modules.reduce((sum, module) => {
    return sum + module.progressPercentage;
  }, 0);
  
  this.overallProgress = Math.round(totalProgress / this.modules.length);
  
  // Update completion status
  if (this.overallProgress === 100) {
    this.completionStatus = 'completed';
    if (!this.completedAt) {
      this.completedAt = new Date();
    }
  } else if (this.overallProgress > 0) {
    this.completionStatus = 'in_progress';
  }
};

// Method to update streaks
progressSchema.methods.updateStreaks = function() {
  const today = new Date().toDateString();
  const lastActivityDate = this.streaks.lastActivityDate;
  
  if (!lastActivityDate) {
    // First activity
    this.streaks.current = 1;
    this.streaks.longest = 1;
    this.streaks.lastActivityDate = new Date();
  } else {
    const lastActivityDateString = lastActivityDate.toDateString();
    
    if (lastActivityDateString === today) {
      // Same day, no change to streak
      return;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayString = yesterday.toDateString();
    
    if (lastActivityDateString === yesterdayString) {
      // Consecutive day
      this.streaks.current += 1;
      this.streaks.longest = Math.max(this.streaks.longest, this.streaks.current);
    } else {
      // Streak broken
      this.streaks.current = 1;
    }
    
    this.streaks.lastActivityDate = new Date();
  }
};

// Method to calculate daily progress rate
progressSchema.methods.calculateDailyProgress = function() {
  if (!this.enrollmentDate) return 0;
  
  const daysSinceEnrollment = Math.max(1, 
    Math.ceil((new Date() - this.enrollmentDate) / (1000 * 60 * 60 * 24))
  );
  
  return this.overallProgress / daysSinceEnrollment;
};

// Method to mark lesson as completed
progressSchema.methods.completeLesson = function(moduleId, lessonId, timeSpent = 0) {
  const moduleProgress = this.modules.find(m => m.moduleId.toString() === moduleId.toString());
  
  if (!moduleProgress) {
    throw new Error('Module not found in progress');
  }
  
  // Check if lesson already completed
  const existingLesson = moduleProgress.completedLessons.find(
    l => l.lessonId.toString() === lessonId.toString()
  );
  
  if (!existingLesson) {
    moduleProgress.completedLessons.push({
      lessonId,
      completedAt: new Date(),
      timeSpent
    });
  }
  
  // Update module progress
  moduleProgress.progressPercentage = Math.round(
    (moduleProgress.completedLessons.length / moduleProgress.totalLessons) * 100
  );
  
  // Update module status
  if (moduleProgress.progressPercentage === 100) {
    moduleProgress.status = 'completed';
    moduleProgress.completedAt = new Date();
  } else if (moduleProgress.status === 'not_started') {
    moduleProgress.status = 'current';
    moduleProgress.startedAt = new Date();
  }
  
  // Add time spent
  moduleProgress.timeSpent += timeSpent;
  this.totalTimeSpent += timeSpent;
  
  // Update last accessed
  this.lastAccessedAt = new Date();
  moduleProgress.lastAccessedAt = new Date();
  
  return this.save();
};

// Method to unlock next module
progressSchema.methods.unlockNextModule = function() {
  const currentModuleIndex = this.modules.findIndex(m => m.status === 'current' || m.status === 'completed');
  
  if (currentModuleIndex >= 0 && currentModuleIndex < this.modules.length - 1) {
    const currentModule = this.modules[currentModuleIndex];
    
    if (currentModule.status === 'completed') {
      const nextModule = this.modules[currentModuleIndex + 1];
      if (nextModule.status === 'locked') {
        nextModule.status = 'current';
        this.currentModule = nextModule.moduleId;
      }
    }
  }
};

// Static method to get user's active courses
progressSchema.statics.getActiveCourses = function(userId) {
  return this.find({
    userId,
    completionStatus: { $in: ['not_started', 'in_progress'] }
  }).populate('courseId', 'title thumbnail difficulty estimatedHours');
};

// Static method to get completion statistics
progressSchema.statics.getCompletionStats = function(courseId) {
  return this.aggregate([
    { $match: { courseId: mongoose.Types.ObjectId(courseId) } },
    {
      $group: {
        _id: '$completionStatus',
        count: { $sum: 1 }
      }
    }
  ]);
};

// Static method to get average time spent
progressSchema.statics.getAverageTimeSpent = function(courseId) {
  return this.aggregate([
    { $match: { courseId: mongoose.Types.ObjectId(courseId) } },
    {
      $group: {
        _id: null,
        averageTime: { $avg: '$totalTimeSpent' },
        totalStudents: { $sum: 1 }
      }
    }
  ]);
};

// Method to add note
progressSchema.methods.addNote = function(lessonId, content) {
  const existingNoteIndex = this.notes.findIndex(
    n => n.lessonId.toString() === lessonId.toString()
  );
  
  if (existingNoteIndex >= 0) {
    this.notes[existingNoteIndex].content = content;
    this.notes[existingNoteIndex].updatedAt = new Date();
  } else {
    this.notes.push({
      lessonId,
      content,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }
  
  return this.save();
};

// Method to add bookmark
progressSchema.methods.addBookmark = function(lessonId, timestamp = 0, note = '') {
  this.bookmarks.push({
    lessonId,
    timestamp,
    note,
    createdAt: new Date()
  });
  
  return this.save();
};

module.exports = mongoose.model('Progress', progressSchema);
