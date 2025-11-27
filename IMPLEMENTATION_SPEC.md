# Interactive ML Labs Platform - Implementation Specification

## Project Overview
A minimal viable product (MVP) for delivering interactive machine learning course modules with quizzes, assignments, and progress tracking.

---

## 1. UI/UX Flow & Wireframes

### 1.1 Application Flow
```
Landing Page → Course List → Module View → Lesson Content → Quiz/Assignment → Progress Dashboard
```

### 1.2 Key User Journeys

#### Student Journey:
1. Register/Login
2. Browse available courses
3. Enroll in course
4. View module list
5. Complete lessons sequentially
6. Take quizzes/submit assignments
7. Track progress

#### Instructor Journey:
1. Login to admin dashboard
2. Create/edit course content
3. Review submissions
4. Monitor student progress
5. Provide feedback

### 1.3 Core Pages

#### Homepage
```html
<!-- Wireframe Structure -->
<header>
  <nav>
    <logo>ML Labs</logo>
    <menu>Courses | Dashboard | Profile</menu>
  </nav>
</header>
<main>
  <hero>
    <h1>Interactive Machine Learning Labs</h1>
    <p>Learn ML through hands-on coding exercises</p>
    <cta-button>Browse Courses</cta-button>
  </hero>
  <featured-courses />
</main>
```

#### Course Module List
```html
<div class="module-list">
  <course-header />
  <progress-bar />
  <module-cards>
    <module-card status="completed|current|locked" />
  </module-cards>
</div>
```

#### Lesson Viewer
```html
<div class="lesson-layout">
  <sidebar>
    <module-nav />
  </sidebar>
  <main>
    <lesson-content />
    <interactive-elements />
    <navigation-controls />
  </main>
</div>
```

---

## 2. Component Architecture

### 2.1 React Component Hierarchy
```
App
├── Router
├── AuthProvider
├── Header
│   ├── Navigation
│   └── UserMenu
├── Pages
│   ├── HomePage
│   │   ├── Hero
│   │   └── CourseGrid
│   ├── CoursePage
│   │   ├── CourseHeader
│   │   ├── ProgressTracker
│   │   └── ModuleList
│   ├── LessonPage
│   │   ├── Sidebar
│   │   ├── ContentViewer
│   │   └── InteractiveQuiz
│   └── DashboardPage
│       ├── ProgressChart
│       └── RecentActivity
└── Footer
```

### 2.2 Key Components with Props

#### CourseCard Component
```jsx
const CourseCard = ({ 
  courseId, 
  title, 
  description, 
  progress, 
  difficulty,
  estimatedTime,
  enrollmentStatus 
}) => {
  return (
    <div className="course-card">
      <img src={thumbnail} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <ProgressBar progress={progress} />
      <Button>
        {enrollmentStatus === 'enrolled' ? 'Continue' : 'Enroll'}
      </Button>
    </div>
  );
};
```

#### InteractiveQuiz Component
```jsx
const InteractiveQuiz = ({ 
  questions, 
  onSubmit, 
  timeLimit,
  allowRetakes 
}) => {
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  
  return (
    <div className="quiz-container">
      <QuizProgress current={currentQuestion} total={questions.length} />
      <Question 
        question={questions[currentQuestion]}
        onAnswer={(answer) => setAnswers({...answers, [currentQuestion]: answer})}
      />
      <QuizNavigation />
    </div>
  );
};
```

### 2.3 State Management Strategy

#### Context-based State Management
```jsx
// AuthContext for user authentication
const AuthContext = createContext();

// CourseContext for course data
const CourseContext = createContext();

// ProgressContext for tracking user progress
const ProgressContext = createContext();
```

---

## 3. Data Model & Schema

### 3.1 User Schema
```json
{
  "_id": "ObjectId",
  "email": "user@example.com",
  "password": "hashed_password",
  "firstName": "John",
  "lastName": "Doe",
  "role": "student|instructor|admin",
  "profile": {
    "avatar": "url",
    "bio": "string",
    "skills": ["Python", "ML"],
    "experience": "beginner|intermediate|advanced"
  },
  "preferences": {
    "notifications": true,
    "theme": "light|dark"
  },
  "createdAt": "2024-01-01T00:00:00Z",
  "lastLogin": "2024-01-01T00:00:00Z"
}
```

### 3.2 Course Schema
```json
{
  "_id": "ObjectId",
  "title": "Introduction to Machine Learning",
  "description": "Learn the fundamentals of ML",
  "instructorId": "ObjectId",
  "difficulty": "beginner|intermediate|advanced",
  "estimatedHours": 40,
  "tags": ["python", "ml", "statistics"],
  "thumbnail": "url",
  "status": "draft|published|archived",
  "modules": ["module_id_1", "module_id_2"],
  "prerequisites": ["course_id_1"],
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

### 3.3 Module Schema
```json
{
  "_id": "ObjectId",
  "courseId": "ObjectId",
  "title": "Linear Regression Basics",
  "description": "Understanding linear regression",
  "order": 1,
  "lessons": [
    {
      "lessonId": "ObjectId",
      "title": "What is Linear Regression?",
      "type": "video|text|code|quiz",
      "content": {
        "videoUrl": "url",
        "transcript": "text",
        "codeSnippets": [],
        "slides": []
      },
      "duration": 15,
      "isRequired": true
    }
  ],
  "quiz": {
    "quizId": "ObjectId",
    "questions": [],
    "passingScore": 80,
    "timeLimit": 30
  }
}
```

### 3.4 Quiz Schema
```json
{
  "_id": "ObjectId",
  "moduleId": "ObjectId",
  "title": "Linear Regression Quiz",
  "questions": [
    {
      "id": "q1",
      "type": "multiple-choice|code|short-answer",
      "question": "What is the main assumption of linear regression?",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": "A",
      "explanation": "Linear relationship assumption",
      "points": 10
    }
  ],
  "timeLimit": 30,
  "attempts": 3,
  "passingScore": 80
}
```

### 3.5 Progress Schema
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "courseId": "ObjectId",
  "enrollmentDate": "2024-01-01T00:00:00Z",
  "completionStatus": "not_started|in_progress|completed",
  "overallProgress": 65,
  "modules": [
    {
      "moduleId": "ObjectId",
      "status": "completed|current|locked",
      "completedLessons": ["lesson1", "lesson2"],
      "quizScore": 85,
      "timeSpent": 120
    }
  ],
  "certificates": [],
  "lastAccessed": "2024-01-01T00:00:00Z"
}
```

### 3.6 Submission Schema
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "assignmentId": "ObjectId",
  "submissionType": "file|code|text",
  "content": {
    "fileUrl": "url",
    "code": "string",
    "text": "string"
  },
  "submittedAt": "2024-01-01T00:00:00Z",
  "status": "submitted|graded|returned",
  "feedback": {
    "score": 85,
    "comments": "Great work!",
    "rubric": {}
  }
}
```

---

## 4. API Design & Endpoints

### 4.1 Authentication Endpoints
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh
GET  /api/auth/profile
PUT  /api/auth/profile
```

#### Example: Login Request/Response
```json
// POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

// Response
{
  "success": true,
  "data": {
    "user": {
      "id": "user123",
      "email": "user@example.com",
      "firstName": "John",
      "role": "student"
    },
    "accessToken": "jwt_token_here",
    "refreshToken": "refresh_token_here"
  }
}
```

### 4.2 Course Management Endpoints
```
GET    /api/courses                    # List all courses
GET    /api/courses/:id                # Get course details
POST   /api/courses                    # Create course (instructor)
PUT    /api/courses/:id                # Update course
DELETE /api/courses/:id                # Delete course
POST   /api/courses/:id/enroll         # Enroll in course
GET    /api/courses/:id/modules        # Get course modules
```

### 4.3 Module & Lesson Endpoints
```
GET  /api/modules/:id                  # Get module details
GET  /api/modules/:id/lessons          # Get module lessons
POST /api/modules/:id/lessons          # Create lesson
PUT  /api/lessons/:id                  # Update lesson
GET  /api/lessons/:id/content          # Get lesson content
```

### 4.4 Quiz & Assessment Endpoints
```
GET  /api/quizzes/:id                  # Get quiz questions
POST /api/quizzes/:id/submit           # Submit quiz answers
GET  /api/quizzes/:id/results          # Get quiz results
POST /api/assignments/:id/submit       # Submit assignment
```

#### Example: Quiz Submission
```json
// POST /api/quizzes/quiz123/submit
{
  "answers": {
    "q1": "A",
    "q2": ["option1", "option3"],
    "q3": "Linear regression assumes..."
  },
  "timeSpent": 25
}

// Response
{
  "success": true,
  "data": {
    "score": 85,
    "totalPoints": 100,
    "passed": true,
    "feedback": {
      "q1": { "correct": true, "explanation": "..." },
      "q2": { "correct": false, "explanation": "..." }
    }
  }
}
```

### 4.5 Progress Tracking Endpoints
```
GET  /api/progress/:userId/:courseId   # Get user progress
POST /api/progress/lesson              # Mark lesson complete
POST /api/progress/module              # Mark module complete
GET  /api/analytics/dashboard          # Get dashboard data
```

### 4.6 File Upload Endpoints
```
POST /api/upload/assignment            # Upload assignment files
POST /api/upload/avatar               # Upload profile picture
GET  /api/files/:id                   # Download file
```

---

## 5. Interactive Features Implementation

### 5.1 Quiz Widget Implementation
```jsx
const QuizWidget = ({ quizId, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes

  const submitQuiz = async () => {
    const response = await api.post(`/quizzes/${quizId}/submit`, {
      answers,
      timeSpent: 1800 - timeRemaining
    });
    onComplete(response.data);
  };

  return (
    <div className="quiz-widget">
      <QuizTimer time={timeRemaining} />
      <QuestionRenderer 
        question={questions[currentQuestion]}
        onAnswer={(answer) => setAnswers({...answers, [currentQuestion]: answer})}
      />
      <QuizNavigation 
        current={currentQuestion}
        total={questions.length}
        onNext={() => setCurrentQuestion(prev => prev + 1)}
        onPrevious={() => setCurrentQuestion(prev => prev - 1)}
        onSubmit={submitQuiz}
      />
    </div>
  );
};
```

### 5.2 File Upload Component
```jsx
const AssignmentUpload = ({ assignmentId, onUpload }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('assignmentId', assignmentId);

    try {
      const response = await api.post('/upload/assignment', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onUpload(response.data);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-widget">
      <input 
        type="file" 
        onChange={(e) => setFile(e.target.files[0])}
        accept=".pdf,.doc,.docx,.py,.ipynb"
      />
      <button onClick={handleUpload} disabled={!file || uploading}>
        {uploading ? 'Uploading...' : 'Submit Assignment'}
      </button>
    </div>
  );
};
```

### 5.3 Progress Tracker Component
```jsx
const ProgressTracker = ({ courseId, userId }) => {
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    fetchProgress();
  }, [courseId, userId]);

  const fetchProgress = async () => {
    const response = await api.get(`/progress/${userId}/${courseId}`);
    setProgress(response.data);
  };

  return (
    <div className="progress-tracker">
      <OverallProgress percentage={progress?.overallProgress || 0} />
      <ModuleProgress modules={progress?.modules || []} />
      <TimeSpent total={progress?.totalTimeSpent || 0} />
    </div>
  );
};
```

### 5.4 Video Player with Transcript
```jsx
const VideoPlayer = ({ videoUrl, transcript, onProgress }) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  return (
    <div className="video-player-container">
      <video 
        src={videoUrl}
        controls
        onTimeUpdate={(e) => {
          setCurrentTime(e.target.currentTime);
          onProgress(e.target.currentTime);
        }}
      />
      <TranscriptPanel 
        transcript={transcript}
        currentTime={currentTime}
        visible={showTranscript}
      />
    </div>
  );
};
```

---

## 6. Technology Stack & DevOps

### 6.1 Recommended Tech Stack

#### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS + Headless UI
- **State Management**: React Context + useReducer
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Forms**: React Hook Form + Zod validation
- **Video Player**: Video.js or React Player

#### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT + bcrypt
- **File Storage**: AWS S3 or Cloudinary
- **Email**: SendGrid or Nodemailer
- **Validation**: Joi or Zod

#### DevOps & Hosting
- **Frontend**: Vercel or Netlify
- **Backend**: Railway, Render, or AWS EC2
- **Database**: MongoDB Atlas
- **CI/CD**: GitHub Actions
- **Monitoring**: Sentry
- **Analytics**: Google Analytics

### 6.2 Development Setup

#### Environment Variables
```bash
# Frontend (.env)
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_FILE_UPLOAD_SIZE_LIMIT=10485760

# Backend (.env)
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mllabs
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
```

#### Package.json Scripts
```json
{
  "scripts": {
    "dev": "concurrently \"npm run server\" \"npm run client\"",
    "server": "cd backend && npm run dev",
    "client": "cd frontend && npm start",
    "build": "cd frontend && npm run build",
    "test": "npm run test:client && npm run test:server"
  }
}
```

---

## 7. Security & Accessibility

### 7.1 Security Implementation

#### Authentication Middleware
```javascript
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};
```

#### Input Validation
```javascript
const courseValidation = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().min(10).max(500).required(),
  difficulty: Joi.string().valid('beginner', 'intermediate', 'advanced').required()
});

const validateCourse = (req, res, next) => {
  const { error } = courseValidation.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};
```

#### File Upload Security
```javascript
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10485760 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf|doc|docx|py|ipynb/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  }
});
```

### 7.2 WCAG Accessibility Implementation

#### Semantic HTML Structure
```jsx
const LessonContent = ({ lesson }) => {
  return (
    <main role="main">
      <h1>{lesson.title}</h1>
      <nav aria-label="Lesson navigation">
        <button aria-label="Previous lesson">Previous</button>
        <button aria-label="Next lesson">Next</button>
      </nav>
      <section aria-label="Lesson content">
        {lesson.content}
      </section>
    </main>
  );
};
```

#### Keyboard Navigation
```css
.quiz-button:focus,
.navigation-link:focus {
  outline: 2px solid #0066cc;
  outline-offset: 2px;
}

.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #000;
  color: #fff;
  padding: 8px;
  text-decoration: none;
  z-index: 1000;
}

.skip-link:focus {
  top: 6px;
}
```

#### Screen Reader Support
```jsx
const ProgressBar = ({ progress, label }) => {
  return (
    <div role="progressbar" 
         aria-valuenow={progress} 
         aria-valuemin={0} 
         aria-valuemax={100}
         aria-label={label}>
      <div className="progress-fill" style={{ width: `${progress}%` }}>
        <span className="sr-only">{progress}% complete</span>
      </div>
    </div>
  );
};
```

### 7.3 Role-Based Access Control
```javascript
const roleMiddleware = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
};

// Usage
app.post('/api/courses', authenticateToken, roleMiddleware(['instructor', 'admin']), createCourse);
app.get('/api/analytics', authenticateToken, roleMiddleware(['admin']), getAnalytics);
```

---

## 8. 2-Week MVP Sprint Plan

### Week 1: Core Foundation (8 tickets)

#### Sprint 1 Tickets:

**Ticket 1**: Set up development environment and project structure
- Create React app with TypeScript
- Set up Express backend with basic folder structure
- Configure MongoDB connection
- Set up basic CI/CD pipeline
- **Acceptance**: Dev environment runs locally, basic API responds

**Ticket 2**: Implement user authentication system
- Create User model and auth endpoints
- Implement JWT authentication
- Create login/register forms
- Add protected route middleware
- **Acceptance**: Users can register, login, logout successfully

**Ticket 3**: Build course management system
- Create Course and Module models
- Implement CRUD operations for courses
- Create course list and detail pages
- **Acceptance**: Admins can create courses, users can view course list

**Ticket 4**: Develop lesson viewer interface
- Create lesson content display component
- Implement basic navigation between lessons
- Add video player integration
- **Acceptance**: Users can navigate and view lesson content

### Week 2: Interactive Features (4 tickets)

**Ticket 5**: Implement quiz system
- Create Quiz model and submission logic
- Build interactive quiz widget
- Add timer functionality and auto-submit
- **Acceptance**: Users can take quizzes and receive immediate feedback

**Ticket 6**: Add progress tracking
- Create Progress model
- Implement progress calculation logic
- Build progress dashboard
- **Acceptance**: Users can see their progress across courses

**Ticket 7**: Build file upload for assignments
- Implement secure file upload endpoint
- Create assignment submission interface
- Add file validation and size limits
- **Acceptance**: Users can upload assignments, files are stored securely

**Ticket 8**: Create admin dashboard
- Build instructor interface for content management
- Add student progress viewing
- Implement basic analytics
- **Acceptance**: Instructors can manage content and view student progress

---

## 9. Testing Strategy

### 9.1 Frontend Testing
```javascript
// Component Testing with React Testing Library
import { render, screen, fireEvent } from '@testing-library/react';
import { QuizWidget } from './QuizWidget';

test('quiz widget displays questions and accepts answers', () => {
  const mockQuiz = {
    questions: [
      { id: 'q1', question: 'What is ML?', type: 'multiple-choice' }
    ]
  };

  render(<QuizWidget quiz={mockQuiz} onComplete={jest.fn()} />);
  
  expect(screen.getByText('What is ML?')).toBeInTheDocument();
  
  const submitButton = screen.getByRole('button', { name: /submit/i });
  fireEvent.click(submitButton);
  
  // Assert quiz completion behavior
});
```

### 9.2 Backend Testing
```javascript
// API Testing with Jest and Supertest
const request = require('supertest');
const app = require('../app');

describe('Courses API', () => {
  test('GET /api/courses returns course list', async () => {
    const response = await request(app)
      .get('/api/courses')
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  test('POST /api/courses creates new course', async () => {
    const courseData = {
      title: 'Test Course',
      description: 'Test Description',
      difficulty: 'beginner'
    };

    const response = await request(app)
      .post('/api/courses')
      .set('Authorization', `Bearer ${authToken}`)
      .send(courseData)
      .expect(201);

    expect(response.body.data.title).toBe('Test Course');
  });
});
```

### 9.3 Manual Test Cases

#### User Authentication Flow
1. **Test Case**: User Registration
   - Navigate to registration page
   - Fill in valid user details
   - Submit form
   - **Expected**: User account created, redirected to dashboard

2. **Test Case**: Course Enrollment
   - Login as student
   - Browse course catalog
   - Click "Enroll" on available course
   - **Expected**: User enrolled, course appears in dashboard

3. **Test Case**: Quiz Completion
   - Navigate to quiz within a module
   - Answer all questions
   - Submit quiz
   - **Expected**: Score displayed, progress updated

#### Accessibility Testing
1. Navigate entire app using only keyboard
2. Test with screen reader (VoiceOver/NVDA)
3. Verify color contrast meets WCAG standards
4. Test responsive design on mobile devices

---

## 10. Deployment & Code Review Checklist

### 10.1 Pre-deployment Checklist

#### Code Quality
- [ ] All components have TypeScript interfaces
- [ ] API endpoints have proper error handling
- [ ] Database queries are optimized
- [ ] Security middleware is implemented
- [ ] Environment variables are configured

#### Testing
- [ ] Unit tests pass (>80% coverage)
- [ ] Integration tests pass
- [ ] Manual testing completed
- [ ] Accessibility testing passed
- [ ] Performance testing acceptable

#### Security
- [ ] Input validation on all endpoints
- [ ] Authentication/authorization working
- [ ] File upload restrictions enforced
- [ ] CORS configured correctly
- [ ] Rate limiting implemented

### 10.2 Deployment Scripts
```bash
#!/bin/bash
# deploy.sh

echo "Building frontend..."
cd frontend && npm run build

echo "Deploying to production..."
# Deploy to hosting platform
vercel deploy --prod

echo "Running database migrations..."
# Run any necessary DB updates
npm run migrate

echo "Deployment complete!"
```

---

## 11. Future Extension Points

### 11.1 LMS Integration Readiness
- Standard SCORM package export
- LTI (Learning Tools Interoperability) support
- Grade passback API endpoints
- Single Sign-On (SSO) integration points

### 11.2 Advanced Features
- Real-time collaboration (Socket.io)
- AI-powered content recommendations
- Advanced analytics and reporting
- Mobile app development (React Native)
- Code execution sandbox integration

### 11.3 Scaling Considerations
- Database sharding strategy
- CDN for video content delivery
- Microservices architecture migration
- Auto-scaling infrastructure

---

This specification provides a complete roadmap for building a minimal viable interactive ML labs platform. The modular architecture and clear separation of concerns ensure the application can grow with user needs while maintaining code quality and security standards.
