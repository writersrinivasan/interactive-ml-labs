# Interactive ML Labs - Quick Start Guide

## Getting Started

This repository contains the complete specification and starter templates for building an interactive machine learning education platform.

## Repository Structure
```
interactiveMLLabs/
├── IMPLEMENTATION_SPEC.md          # Complete technical specification
├── frontend-templates/             # React component templates
├── backend-templates/              # Express API templates
├── database-schemas/              # MongoDB schema files
├── deployment/                    # Docker and deployment configs
└── testing/                      # Test templates and utilities
```

## Development Team Roles

### Frontend Developer
- **Primary Focus**: React components, UI/UX implementation
- **Key Files**: `frontend-templates/`, component specifications in main spec
- **Tech Stack**: React 18, TypeScript, Tailwind CSS, React Router

### Backend Developer  
- **Primary Focus**: API development, database design, authentication
- **Key Files**: `backend-templates/`, API specifications in main spec
- **Tech Stack**: Node.js, Express, MongoDB, JWT authentication

### Designer
- **Primary Focus**: UI/UX wireframes, accessibility, responsive design
- **Key Files**: Design specifications in main spec, accessibility guidelines
- **Tools**: Figma/Sketch for detailed mockups, accessibility testing tools

## 2-Week Sprint Breakdown

### Week 1: Foundation
- [ ] Project setup and environment configuration
- [ ] User authentication system
- [ ] Course management CRUD operations
- [ ] Basic lesson viewer interface

### Week 2: Interactive Features
- [ ] Quiz system with timer functionality
- [ ] Progress tracking dashboard
- [ ] File upload for assignments
- [ ] Admin dashboard for content management

## Quick Commands

### Setup Development Environment
```bash
# Clone and setup frontend
npx create-react-app frontend --template typescript
cd frontend && npm install @types/react-router-dom axios tailwindcss

# Setup backend
mkdir backend && cd backend
npm init -y
npm install express mongoose bcryptjs jsonwebtoken cors dotenv
npm install -D @types/express @types/node typescript ts-node nodemon
```

### Run Development Servers
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend  
cd frontend && npm start
```

## Key Implementation Notes

1. **State Management**: Use React Context for global state, local state for component-specific data
2. **API Design**: RESTful endpoints with consistent error handling and response formats
3. **Security**: JWT authentication, input validation, role-based access control
4. **Accessibility**: WCAG 2.1 AA compliance, keyboard navigation, screen reader support
5. **Testing**: Jest for unit tests, React Testing Library for component tests

## Resources
- **Main Specification**: See `IMPLEMENTATION_SPEC.md` for complete technical details
- **API Documentation**: Detailed endpoint specifications with request/response examples
- **Component Library**: Reusable React components with TypeScript interfaces
- **Database Schemas**: Complete MongoDB models with validation rules

## Support
For questions during development, refer to the detailed specifications in `IMPLEMENTATION_SPEC.md` or create GitHub issues for clarification.
