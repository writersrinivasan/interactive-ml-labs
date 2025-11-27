# 🚀 Interactive ML Labs - Final Setup & Run Guide

## ✅ Current Status
- ✓ Project structure created
- ✓ Backend dependencies installed (`node_modules` present)
- ✓ Frontend dependencies installed (`node_modules` present)  
- ✓ TypeScript compilation working (dist folder created)
- ✓ Port conflict resolved (changed from 5000 to 5001)

## 🏃‍♂️ How to Run the Application

### Step 1: Start the Backend API

Open a terminal and run:

```bash
cd /Users/srinivasanramanujam/Documents/AgenticAI/interactiveMLLabs/backend

# Option A: Run with development watch mode (recommended)
npm run dev

# Option B: Run compiled version
npm run build && npm start

# Option C: Direct node execution
node dist/server.js
```

**Expected Output:**
```
🚀 Server running on port 5001
📊 Environment: development  
🔗 Health check: http://localhost:5001/health
💡 For development without MongoDB, the app will continue with limited functionality
```

The backend will be available at: **http://localhost:5001**

### Step 2: Start the Frontend (New Terminal)

Open a **new terminal** and run:

```bash
cd /Users/srinivasanramanujam/Documents/AgenticAI/interactiveMLLabs/frontend

npm start
```

**Expected Output:**
```
Starting the development server...

Local:            http://localhost:3000
On Your Network:  http://192.168.x.x:3000
```

The frontend will be available at: **http://localhost:3000**

## 🌐 Application Access Points

| Service | URL | Status |
|---------|-----|--------|
| **Main Application** | http://localhost:3000 | Frontend React App |
| **API Server** | http://localhost:5001 | Backend Express API |
| **Health Check** | http://localhost:5001/health | API Health Status |
| **Auth Endpoint** | http://localhost:5001/api/auth/login | Authentication |

## 🔐 Demo Login Credentials

Since we're running without a database, use these demo credentials:

**Student Account:**
- Email: `demo@mllabs.com`
- Password: `password`

**Instructor Account:**
- Email: `admin@mllabs.com`  
- Password: `password`

## 🧪 Testing the Setup

### 1. Test Backend Health
```bash
curl http://localhost:5001/health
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

### 2. Test Authentication  
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "demo@mllabs.com", "password": "password"}'
```

Expected response:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "1",
      "email": "demo@mllabs.com",
      "firstName": "Demo",
      "lastName": "User",
      "role": "student"
    },
    "accessToken": "...",
    "refreshToken": "...",
    "tokenType": "Bearer",
    "expiresIn": 900
  }
}
```

### 3. Test Frontend
1. Open http://localhost:3000 in your browser
2. You should see the Interactive ML Labs interface
3. Try logging in with the demo credentials

## 🛠️ Troubleshooting

### Backend Won't Start
1. **Port 5001 in use:**
   ```bash
   lsof -i :5001
   # If something is running, kill it or change the port in backend/.env
   ```

2. **Check for errors:**
   ```bash
   cd backend
   npm run dev
   # Look for error messages in the console
   ```

3. **Missing dependencies:**
   ```bash
   cd backend
   npm install
   ```

### Frontend Won't Start
1. **Port 3000 in use:**
   ```bash
   lsof -i :3000
   # If something is running, kill it or the React app will suggest a different port
   ```

2. **Missing dependencies:**
   ```bash
   cd frontend  
   npm install
   ```

3. **Build errors:**
   ```bash
   cd frontend
   npm run build
   # Check for TypeScript/compilation errors
   ```

### Database Connection
- The app is configured to work **without MongoDB** for demo purposes
- You'll see a message: "For development without MongoDB, the app will continue with limited functionality"
- For full functionality, install MongoDB or use MongoDB Atlas

## 🎯 What You Can Test

### Current Working Features:
1. **Backend API:**
   - ✅ Health check endpoint
   - ✅ Demo authentication (login)
   - ✅ CORS configured for local development
   - ✅ Error handling and middleware

2. **Frontend:**
   - ✅ React application with Tailwind CSS
   - ✅ Routing setup
   - ✅ Authentication context
   - ✅ API service configuration

3. **Demo Authentication:**
   - ✅ Login with demo credentials
   - ✅ JWT token generation
   - ✅ User role management

### Not Yet Implemented (Future Development):
- Course management CRUD operations
- Quiz functionality  
- Progress tracking
- File uploads
- Database integration
- Full user registration

## 🐳 Docker Alternative

If you have Docker installed, you can use:

```bash
# For simple setup (MongoDB required separately)
docker-compose up --build

# For full production setup  
cd deployment
docker-compose up --build
```

## 📝 Next Development Steps

1. **Add Database:** Set up MongoDB or MongoDB Atlas
2. **Implement Courses:** Add full course CRUD operations
3. **Build Quizzes:** Implement interactive quiz functionality
4. **Add Progress:** Build progress tracking features
5. **File Uploads:** Implement assignment submissions
6. **Testing:** Add comprehensive test coverage

## 🤝 Need Help?

If you encounter any issues:

1. Check both terminal windows for error messages
2. Ensure both ports (3000, 5001) are available
3. Verify Node.js version is 18+ (`node --version`)
4. Check that all dependencies are installed
5. Review the console output for specific error details

---

**🎉 Happy coding! Your Interactive ML Labs application is ready for development!**

The basic architecture is in place and you can now:
- Test the API endpoints
- Develop new features  
- Add your course content
- Customize the UI/UX
- Deploy to production when ready
