#!/bin/bash

# Interactive ML Labs - Local Development Setup
echo "🚀 Starting Interactive ML Labs in Development Mode"
echo "=================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check if a service is running on a port
check_port() {
    lsof -i :$1 >/dev/null 2>&1
}

echo -e "${YELLOW}Checking prerequisites...${NC}"

# Check Node.js
if command_exists node; then
    echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"
else
    echo -e "${RED}✗ Node.js not found. Please install Node.js 18+ from https://nodejs.org${NC}"
    exit 1
fi

# Check npm
if command_exists npm; then
    echo -e "${GREEN}✓ npm found: $(npm --version)${NC}"
else
    echo -e "${RED}✗ npm not found. Please install npm${NC}"
    exit 1
fi

echo ""
echo -e "${YELLOW}Setting up database...${NC}"

# For development, we'll use MongoDB Atlas or a local MongoDB
# Let's modify the backend to use MongoDB Atlas for easy setup
echo -e "${YELLOW}Note: For this demo, we'll use an in-memory database fallback${NC}"

echo ""
echo -e "${YELLOW}Starting services...${NC}"

# Create logs directory
mkdir -p logs

# Start backend
echo -e "${YELLOW}Starting backend API server...${NC}"
cd backend
npm run dev > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 5

# Check if backend is running
if check_port 5000; then
    echo -e "${GREEN}✓ Backend API server started on port 5000${NC}"
else
    echo -e "${RED}✗ Backend failed to start. Check logs/backend.log${NC}"
    # Kill backend process if it's running
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

# Start frontend
echo -e "${YELLOW}Starting frontend React app...${NC}"
cd frontend
npm start > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

# Wait for frontend to start
echo -e "${YELLOW}Waiting for frontend to start (this may take a moment)...${NC}"
sleep 15

# Check if frontend is running
if check_port 3000; then
    echo -e "${GREEN}✓ Frontend React app started on port 3000${NC}"
else
    echo -e "${RED}✗ Frontend failed to start. Check logs/frontend.log${NC}"
    # Kill processes
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 1
fi

echo ""
echo -e "${GREEN}🎉 Application started successfully!${NC}"
echo "=================================================="
echo -e "${GREEN}Frontend:${NC} http://localhost:3000"
echo -e "${GREEN}Backend API:${NC} http://localhost:5000"
echo -e "${GREEN}API Health Check:${NC} http://localhost:5000/api/health"
echo ""
echo -e "${YELLOW}To stop the application:${NC}"
echo "  Press Ctrl+C or run: kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo -e "${YELLOW}Logs are available in:${NC}"
echo "  Backend: logs/backend.log"
echo "  Frontend: logs/frontend.log"
echo ""

# Save PIDs for easy cleanup
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

# Wait for user to stop
echo -e "${YELLOW}Press Ctrl+C to stop all services...${NC}"
trap 'echo -e "\n${YELLOW}Stopping services...${NC}"; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; rm -f .backend.pid .frontend.pid; exit' INT

# Keep script running
while true; do
    sleep 1
done
