// Course.model.js - MongoDB Course Schema with Mongoose
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters long'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  
  description: {
    type: String,
    required: [true, 'Course description is required'],
    trim: true,
    minlength: [10, 'Description must be at least 10 characters long'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  
  shortDescription: {
    type: String,
    trim: true,
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  
  instructorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Instructor is required']
  },
  
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: [true, 'Difficulty level is required']
  },
  
  estimatedHours: {
    type: Number,
    required: [true, 'Estimated hours is required'],
    min: [1, 'Estimated hours must be at least 1'],
    max: [500, 'Estimated hours cannot exceed 500']
  },
  
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'machine-learning',
      'deep-learning', 
      'data-science',
      'statistics',
      'programming',
      'mathematics',
      'computer-vision',
      'natural-language-processing',
      'reinforcement-learning'
    ]
  },
  
  thumbnail: {
    type: String,
    default: null
  },
  
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  
  modules: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Module'
  }],
  
  prerequisites: [{
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course'
    },
    title: String,
    required: {
      type: Boolean,
      default: true
    }
  }],
  
  learningObjectives: [{
    type: String,
    trim: true,
    maxlength: [200, 'Learning objective cannot exceed 200 characters']
  }],
  
  pricing: {
    type: {
      type: String,
      enum: ['free', 'paid', 'subscription'],
      default: 'free'
    },
    amount: {
      type: Number,
      min: 0,
      default: 0
    },
    currency: {
      type: String,
      default: 'USD'
    }
  },
  
  enrollment: {
    maxStudents: {
      type: Number,
      default: null // null means unlimited
    },
    currentEnrollment: {
      type: Number,
      default: 0
    },
    enrollmentStartDate: {
      type: Date,
      default: null
    },
    enrollmentEndDate: {
      type: Date,
      default: null
    }
  },
  
  settings: {
    isPublic: {
      type: Boolean,
      default: true
    },
    allowSelfEnrollment: {
      type: Boolean,
      default: true
    },
    requireApproval: {
      type: Boolean,
      default: false
    },
    enableDiscussions: {
      type: Boolean,
      default: true
    },
    enableCertificates: {
      type: Boolean,
      default: true
    },
    passingGrade: {
      type: Number,
      min: 0,
      max: 100,
      default: 70
    }
  },
  
  statistics: {
    totalEnrollments: {
      type: Number,
      default: 0
    },
    completionRate: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      default: 0
    },
    totalRatings: {
      type: Number,
      default: 0
    },
    totalViews: {
      type: Number,
      default: 0
    }
  },
  
  publishedAt: {
    type: Date,
    default: null
  },
  
  lastModified: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for performance
courseSchema.index({ instructorId: 1 });
courseSchema.index({ status: 1 });
courseSchema.index({ category: 1 });
courseSchema.index({ difficulty: 1 });
courseSchema.index({ tags: 1 });
courseSchema.index({ 'pricing.type': 1 });
courseSchema.index({ createdAt: -1 });
courseSchema.index({ publishedAt: -1 });

// Text index for search
courseSchema.index({
  title: 'text',
  description: 'text',
  tags: 'text'
}, {
  weights: {
    title: 10,
    description: 5,
    tags: 1
  }
});

// Virtual for enrollment availability
courseSchema.virtual('isEnrollmentOpen').get(function() {
  const now = new Date();
  
  if (!this.settings.allowSelfEnrollment) return false;
  if (this.status !== 'published') return false;
  
  if (this.enrollment.enrollmentStartDate && now < this.enrollment.enrollmentStartDate) {
    return false;
  }
  
  if (this.enrollment.enrollmentEndDate && now > this.enrollment.enrollmentEndDate) {
    return false;
  }
  
  if (this.enrollment.maxStudents && this.enrollment.currentEnrollment >= this.enrollment.maxStudents) {
    return false;
  }
  
  return true;
});

// Virtual for spots remaining
courseSchema.virtual('spotsRemaining').get(function() {
  if (!this.enrollment.maxStudents) return null;
  return Math.max(0, this.enrollment.maxStudents - this.enrollment.currentEnrollment);
});

// Pre-save middleware
courseSchema.pre('save', function(next) {
  // Update lastModified
  this.lastModified = new Date();
  
  // Set publishedAt when status changes to published
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  
  next();
});

// Static method to find published courses
courseSchema.statics.findPublished = function() {
  return this.find({ status: 'published' });
};

// Static method to find courses by category
courseSchema.statics.findByCategory = function(category) {
  return this.find({ category, status: 'published' });
};

// Static method to find courses by difficulty
courseSchema.statics.findByDifficulty = function(difficulty) {
  return this.find({ difficulty, status: 'published' });
};

// Static method for search
courseSchema.statics.search = function(query, options = {}) {
  const searchQuery = {
    $text: { $search: query },
    status: 'published'
  };
  
  if (options.category) {
    searchQuery.category = options.category;
  }
  
  if (options.difficulty) {
    searchQuery.difficulty = options.difficulty;
  }
  
  if (options.priceType) {
    searchQuery['pricing.type'] = options.priceType;
  }
  
  return this.find(searchQuery, { score: { $meta: 'textScore' } })
    .sort({ score: { $meta: 'textScore' } })
    .limit(options.limit || 20);
};

// Method to calculate completion rate
courseSchema.methods.updateCompletionRate = async function() {
  const Progress = require('./Progress.model');
  
  const stats = await Progress.aggregate([
    { $match: { courseId: this._id } },
    {
      $group: {
        _id: null,
        totalEnrollments: { $sum: 1 },
        completions: {
          $sum: {
            $cond: [{ $eq: ['$completionStatus', 'completed'] }, 1, 0]
          }
        }
      }
    }
  ]);
  
  if (stats.length > 0) {
    const { totalEnrollments, completions } = stats[0];
    this.statistics.totalEnrollments = totalEnrollments;
    this.statistics.completionRate = totalEnrollments > 0 
      ? Math.round((completions / totalEnrollments) * 100) 
      : 0;
    
    await this.save();
  }
  
  return this.statistics.completionRate;
};

// Method to update average rating
courseSchema.methods.updateRating = async function() {
  const Rating = require('./Rating.model');
  
  const stats = await Rating.aggregate([
    { $match: { courseId: this._id } },
    {
      $group: {
        _id: null,
        averageRating: { $avg: '$rating' },
        totalRatings: { $sum: 1 }
      }
    }
  ]);
  
  if (stats.length > 0) {
    this.statistics.averageRating = Math.round(stats[0].averageRating * 10) / 10;
    this.statistics.totalRatings = stats[0].totalRatings;
  } else {
    this.statistics.averageRating = 0;
    this.statistics.totalRatings = 0;
  }
  
  await this.save();
  return this.statistics.averageRating;
};

// Method to increment view count
courseSchema.methods.incrementViews = function() {
  return this.updateOne({ $inc: { 'statistics.totalViews': 1 } });
};

// Method to enroll a student
courseSchema.methods.enrollStudent = function() {
  return this.updateOne({ $inc: { 'enrollment.currentEnrollment': 1 } });
};

// Method to unenroll a student
courseSchema.methods.unenrollStudent = function() {
  return this.updateOne({ $inc: { 'enrollment.currentEnrollment': -1 } });
};

module.exports = mongoose.model('Course', courseSchema);
