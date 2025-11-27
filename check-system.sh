#!/bin/bash

# Interactive ML Labs - Troubleshooting and Setup Check
echo "🔍 Interactive ML Labs - System Check"
echo "===================================="

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}1. Checking Node.js installation...${NC}"
if command -v node >/dev/null 2>&1; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js found: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js not found. Install from https://nodejs.org${NC}"
    exit 1
fi

echo -e "${YELLOW}2. Checking npm installation...${NC}"
if command -v npm >/dev/null 2>&1; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ npm found: $NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm not found${NC}"
    exit 1
fi

echo -e "${YELLOW}3. Checking project dependencies...${NC}"

# Check backend
if [ -d "backend/node_modules" ]; then
    echo -e "${GREEN}✓ Backend dependencies installed${NC}"
else
    echo -e "${RED}✗ Backend dependencies missing${NC}"
    echo -e "${YELLOW}  Run: cd backend && npm install${NC}"
fi

# Check frontend
if [ -d "frontend/node_modules" ]; then
    echo -e "${GREEN}✓ Frontend dependencies installed${NC}"
else
    echo -e "${RED}✗ Frontend dependencies missing${NC}"
    echo -e "${YELLOW}  Run: cd frontend && npm install${NC}"
fi

echo -e "${YELLOW}4. Checking port availability...${NC}"

# Check port 5001 (backend)
if lsof -i :5001 >/dev/null 2>&1; then
    echo -e "${YELLOW}⚠ Port 5001 is in use${NC}"
    lsof -i :5001
    echo -e "${YELLOW}  You may need to kill the process or change the port${NC}"
else
    echo -e "${GREEN}✓ Port 5001 available for backend${NC}"
fi

# Check port 3000 (frontend)
if lsof -i :3000 >/dev/null 2>&1; then
    echo -e "${YELLOW}⚠ Port 3000 is in use${NC}"
    lsof -i :3000
    echo -e "${YELLOW}  You may need to kill the process or choose a different port${NC}"
else
    echo -e "${GREEN}✓ Port 3000 available for frontend${NC}"
fi

echo -e "${YELLOW}5. Checking TypeScript compilation...${NC}"
if [ -d "backend/dist" ]; then
    echo -e "${GREEN}✓ Backend compiled (dist folder exists)${NC}"
else
    echo -e "${YELLOW}⚠ Backend not compiled. Run: cd backend && npm run build${NC}"
fi

echo ""
echo -e "${YELLOW}6. Quick start commands:${NC}"
echo "   Backend:  cd backend && npm run dev"
echo "   Frontend: cd frontend && npm start"
echo ""
echo -e "${YELLOW}7. Test URLs:${NC}"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5001"
echo "   Health:   http://localhost:5001/health"
echo ""
echo -e "${GREEN}System check complete!${NC}"
