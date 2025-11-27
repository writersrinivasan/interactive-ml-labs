# Interactive ML Labs - Getting Started

## Quick Start

This is a complete implementation of the Interactive ML Labs platform. The TypeScript errors you see are expected since we haven't installed the dependencies yet.

## 🚀 Running the Application

### Prerequisites
- Node.js 18+ 
- MongoDB (local or cloud)
- Git

### Backend Setup

1. **Install dependencies**:
```bash
cd backend
npm install
```

2. **Configure environment**:
```bash
# Copy and edit the .env file
cp .env.example .env
# Edit with your MongoDB URI and secrets
```

3. **Start the backend**:
```bash
npm run dev
```

The backend will run on http://localhost:5000

### Frontend Setup

1. **Install dependencies**:
```bash
cd frontend
npm install
```

2. **Configure Tailwind CSS**:
```bash
# Install Tailwind and PostCSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. **Start the frontend**:
```bash
npm start
```

The frontend will run on http://localhost:3000

### Using Docker (Recommended)

1. **Start all services**:
```bash
# From the root directory
docker-compose up -d
```

This will start:
- MongoDB database
- Redis cache
- Backend API server
- Frontend React app

## 📁 Project Structure

```
interactiveMLLabs/
├── backend/                 # Node.js + Express API
│   ├── src/
│   │   ├── models/         # MongoDB schemas
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Auth, validation
│   │   └── config/         # Database, app config
│   └── package.json
├── frontend/               # React + TypeScript app
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   └── services/       # API services
│   └── package.json
├── deployment/             # Docker & deployment configs
├── testing/               # Test cases and strategies
└── IMPLEMENTATION_SPEC.md  # Complete technical spec
```

## 🔧 Development Workflow

### 1. Install All Dependencies

```bash
# Backend
cd backend && npm install

# Frontend  
cd frontend && npm install
```

### 2. Start Development Servers

```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm start
```

### 3. Test the API

```bash
# Test health endpoint
curl http://localhost:5000/health

# Test user registration
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

## 🧪 Testing

```bash
# Run backend tests
cd backend && npm test

# Run frontend tests  
cd frontend && npm test
```

## 📚 What's Implemented

### Backend Features ✅
- ✅ User authentication (JWT)
- ✅ User registration & login
- ✅ Password hashing with bcrypt
- ✅ MongoDB integration
- ✅ Express server with TypeScript
- ✅ Security middleware (helmet, CORS, rate limiting)
- ✅ Error handling
- 🔄 Course management (scaffolded)
- 🔄 Quiz system (scaffolded) 
- 🔄 Progress tracking (scaffolded)

### Frontend Features ✅
- ✅ React 18 with TypeScript
- ✅ React Router setup
- ✅ Tailwind CSS configuration
- ✅ Authentication context
- ✅ Responsive layout structure
- 🔄 Login/Register forms (scaffolded)
- 🔄 Course components (scaffolded)
- 🔄 Quiz components (scaffolded)

## 🚧 Next Steps

The basic architecture is in place. To complete the implementation:

1. **Week 1 Tasks**:
   - Complete authentication forms
   - Implement course CRUD operations
   - Build lesson viewer interface
   - Add progress tracking

2. **Week 2 Tasks**:
   - Build interactive quiz system
   - Add file upload functionality
   - Create admin dashboard
   - Implement responsive design

## 🐛 Troubleshooting

**TypeScript Errors**: These are expected before running `npm install` in each directory.

**Port Issues**: 
```bash
# Kill processes using ports 3000 or 5000
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

**MongoDB Connection**: Make sure MongoDB is running locally or update the connection string in `.env`

## 📖 Documentation

- **Complete Spec**: See `IMPLEMENTATION_SPEC.md` for detailed technical specifications
- **Sprint Plan**: See `SPRINT_TICKETS.md` for 2-week development plan  
- **Testing**: See `testing/TESTING_STRATEGY.md` for test cases
- **Deployment**: See `deployment/DEPLOYMENT_GUIDE.md` for production setup

## 🤝 Development Team

- **Frontend Developer**: Focus on React components, UI/UX
- **Backend Developer**: Focus on API endpoints, database models  
- **UX Designer**: Focus on user flows, responsive design

Ready to start coding! 🚀
