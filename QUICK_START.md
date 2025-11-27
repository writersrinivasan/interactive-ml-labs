# 🚀 Quick Start Guide - Interactive ML Labs

## Prerequisites Check ✅

1. **Node.js & npm**: You have these installed ✓
2. **Dependencies**: Backend and frontend dependencies are installed ✓

## 🏃‍♂️ Running the Application

### Option 1: Manual Start (Recommended for first run)

#### Step 1: Start Backend API
```bash
cd backend
npm run dev
```
The backend will start on **http://localhost:5000**

#### Step 2: Start Frontend (in a new terminal)
```bash
cd frontend
npm start
```
The frontend will start on **http://localhost:3000**

### Option 2: Using the Development Script
```bash
./start-dev.sh
```

## 🌐 Access Points

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend App** | http://localhost:3000 | Main application interface |
| **Backend API** | http://localhost:5000 | API server |
| **Health Check** | http://localhost:5000/health | Server status |
| **API Documentation** | http://localhost:5000/api | API endpoints |

## 🔐 Demo Login Credentials

For testing the authentication without setting up a database:

- **Student Account**: 
  - Email: `demo@mllabs.com`
  - Password: `password`

- **Instructor Account**:
  - Email: `admin@mllabs.com`
  - Password: `password`

## 🎯 Testing the Application

### 1. Health Check
```bash
curl http://localhost:5000/health
```
Expected response:
```json
{
  "success": true,
  "message": "ML Labs API is running",
  "timestamp": "2025-11-27T...",
  "version": "1.0.0",
  "environment": "development"
}
```

### 2. Login Test
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "demo@mllabs.com", "password": "password"}'
```

### 3. Frontend Access
Navigate to http://localhost:3000 in your browser

## 🛠️ Development Features

- **Hot Reload**: Both frontend and backend support hot reloading
- **TypeScript**: Full TypeScript support with type checking
- **Error Handling**: Comprehensive error handling and logging
- **CORS**: Configured for local development
- **Demo Data**: Works without database setup for quick testing

## 🗂️ Project Structure

```
interactiveMLLabs/
├── backend/          # Express.js API server
├── frontend/         # React.js application  
├── docker-compose.yml # Docker setup (requires Docker)
└── start-dev.sh      # Development startup script
```

## 🐛 Troubleshooting

### Backend Won't Start
- Check if port 5000 is available: `lsof -i :5000`
- Ensure dependencies are installed: `cd backend && npm install`
- Check logs in `logs/backend.log` if using the script

### Frontend Won't Start  
- Check if port 3000 is available: `lsof -i :3000`
- Ensure dependencies are installed: `cd frontend && npm install`
- Check logs in `logs/frontend.log` if using the script

### Database Connection
- For demo purposes, the app works without MongoDB
- For full functionality, install MongoDB or use MongoDB Atlas
- Update `MONGODB_URI` in `backend/.env`

## 🚢 Production Deployment

For production deployment with Docker:
```bash
# Use the full Docker Compose setup
docker-compose -f deployment/docker-compose.yml up --build
```

## 📝 Next Steps

1. **Database Setup**: Install MongoDB for full functionality
2. **Features**: Explore course management, quizzes, and progress tracking
3. **Customization**: Modify the UI/UX in the frontend components
4. **Production**: Deploy using Docker Compose or your preferred platform

## 🤝 Need Help?

- Check `GETTING_STARTED.md` for detailed setup instructions
- Review `PROJECT_OVERVIEW.md` for architecture details
- See `IMPLEMENTATION_SPEC.md` for feature specifications

---

**Happy coding! 🎉**
