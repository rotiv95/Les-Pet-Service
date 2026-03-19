# AI-README: Les Pet Services Project Context

## Project Summary

**Project Name**: Les Pet Services
**Type**: Full-Stack Web Application (College Project)
**Purpose**: A comprehensive pet care service management platform
**Tech Stack**: React (Frontend) + Node.js/Express (Backend)
**Language**: Portuguese (Português de Portugal)

---

## Language & Localization

### Current Status
- ✅ **Frontend Interface**: Entirely in Portuguese (Português de Portugal)
- ✅ **All UI Text**: Portuguese labels, buttons, placeholders, and messages
- ⏳ **Backend**: English (can be translated if needed)
- ⏳ **API Documentation**: English (can be translated if needed)

### Naming Conventions (with Portuguese context)
- Component names remain in English (camelCase)
- Content strings all in Portuguese
- CSS classes in English kebab-case (for consistency)

---

## Business Domain

### Services Offered
1. **Pet Walking** - Daily or scheduled dog walking services
2. **Pet Sitting** - In-home pet care and supervision
3. **Pet Taxi** - Safe pet transportation service

### Key Entities
- **Users** - Pet owners and service providers
- **Services** - Available pet care services
- **Bookings** - Service reservations
- **Ratings/Reviews** - Service feedback system

---

## Project Architecture Overview

### Frontend (React)
**Purpose**: User-facing interface for browsing and booking pet services

**Key Directories**:
- `components/` - Reusable UI components (buttons, cards, modals, headers, footers, navigation)
- `pages/` - Full page components (home, services, booking, profile, admin dashboard)
- `services/` - API client methods for backend communication
- `utils/` - Helper functions, validators, formatters

**Naming Convention**: camelCase for all files and variables (e.g., `petServiceCard.jsx`, `fetchBookings()`)

### Backend (Node.js/Express)
**Purpose**: REST API serving data and business logic

**Key Directories**:
- `config/` - Database connection and Prisma client instance
- `controllers/` - Request handling logic (using Prisma client)
- `routes/` - API endpoint definitions
- `middleware/` - Authentication, validation, error handling
- `utils/` - Helper functions, validators, database utilities
- `prisma/` - Prisma schema definitions and database migrations

**Naming Convention**: camelCase for variables and functions (e.g., `getUserBookings()`, `createServiceBooking()`)

---

## Folder Structure Details

```
frontend/
├── public/                    # Static files
├── src/
│   ├── components/
│   │   ├── Common/           # Shared components (Navigation, Footer, etc.)
│   │   ├── Service/          # Service-related components
│   │   ├── Booking/          # Booking-related components
│   │   └── User/             # User-related components
│   ├── pages/
│   │   ├── home.jsx          # Landing page
│   │   ├── services.jsx      # Services listing/browsing
│   │   ├── booking.jsx       # Booking page
│   │   ├── profile.jsx       # User profile
│   │   ├── admin.jsx         # Admin dashboard
│   │   └── notFound.jsx      # 404 page
│   ├── services/
│   │   ├── apiClient.js      # Axios configuration
│   │   ├── authService.js    # Auth API calls
│   │   ├── serviceService.js # Service API calls
│   │   └── bookingService.js # Booking API calls
│   ├── utils/
│   │   ├── validators.js     # Form validation functions
│   │   ├── formatters.js     # Data formatting utilities
│   │   └── constants.js      # App constants
│   ├── App.jsx
│   └── index.jsx
├── package.json
└── .gitignore

backend/
├── src/
│   ├── config/
│   │   ├── database.js       # Database connection
│   │   ├── environment.js    # Environment variables
│   │   └── constants.js      # App constants
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── serviceController.js
│   │   ├── bookingController.js
│   │   └── authController.js
│   ├── middleware/
│   │   ├── auth.js           # JWT authentication
│   │   ├── validation.js     # Request validation
│   │   └── errorHandler.js   # Error handling
│   ├── models/
│   │   ├── userModel.js
│   │   ├── serviceModel.js
│   │   └── bookingModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── serviceRoutes.js
│   │   └── bookingRoutes.js
│   ├── utils/
│   │   ├── validators.js
│   │   ├── jwtUtils.js
│   │   └── emailUtils.js
│   ├── server.js             # Entry point
│   └── .gitignore
├── package.json
├── .env.example
└── .gitignore
```

---

## Current Development Status

### Completed ✅
- ✅ Project structure and folder organization (frontend & backend separated)
- ✅ GitHub README with comprehensive beginner-friendly setup instructions
- ✅ AI README for LLM context (this file)
- ✅ Environment configuration (.env.example)
- ✅ Package.json files with core dependencies
- ✅ Git ignore files for both frontend and backend
- ✅ All 6 main directories created: components, pages, services, utils (frontend) and config, controllers, middleware, models, routes, utils (backend)
- ✅ Frontend Home Page with Header and Search Bar (Portuguese UI)
- ✅ Header component with home, help, and user icons
- ✅ Responsive SearchBar with 6 service options (interactive buttons)
- ✅ Entire frontend interface in Portuguese
- ✅ React icons library (react-icons) integrated

### To Do (High Priority - Next Phase)
- [ ] Create services listing page (Página de Serviços)
- [ ] Implement backend API routes for services
- [ ] Implement backend API routes for authentication
- [ ] Create authentication pages (Login, Register) in Portuguese
- [ ] Implement booking form and flow
- [x] Database connection implementation (PostgreSQL with Prisma)
- [x] User model and authentication system (JWT)
- [x] Service model and CRUD operations (Partially done, Animal model done)
- [ ] Service model and CRUD operations
- [ ] Booking model and CRUD operations
- [ ] Error handling and validation middleware
- [ ] Testing setup

### Installation & Setup
- ✅ Beginner-friendly Node.js installation instructions added to README
- ✅ Step-by-step setup guide for Windows, macOS, and Linux
- ✅ Troubleshooting section for common issues

---

## Key Concepts & Patterns

### Authentication Flow
- Users register/login and receive JWT token
- Token stored in localStorage on frontend
- Token included in Authorization header for protected API calls
- Backend middleware validates JWT on protected routes

### API Request/Response Pattern
```
Frontend Request → API Service → Backend Controller → Database
Backend Response → API Service → Frontend Component State
```

### Component Hierarchy (Frontend)
```
App
├── Navigation
├── Page Component (pages/)
│   ├── Multiple Sub-Components (components/)
│   └── State management with hooks (useState, useContext)
└── Footer
```

### Database Relationships
- User has many Services (provider)
- User has many Bookings (customer)
- Service has many Bookings
- Booking references User (customer) and Service

---

## Code Standards & Conventions

### Naming Conventions
- **Files**: camelCase.jsx or camelCase.js
- **Components**: PascalCase (MyComponent.jsx)
- **Functions/Variables**: camelCase (getUserData, isLoading)
- **Constants**: UPPER_SNAKE_CASE (MAX_BOOKING_DURATION)
- **CSS Classes**: kebab-case (.service-card, .booking-form)

### Code Organization
1. Imports at the top
2. Component definition or function
3. Exports at the bottom
4. One component per file
5. Keep components focused and single-responsibility

### Environment Variables
- Frontend: REACT_APP_ prefix for all variables (REACT_APP_API_URL)
- Backend: Direct variable names (DATABASE_URL, JWT_SECRET, PORT)

---

## Development Workflow

### When Starting Development
1. Pull latest changes from repository
2. Ensure environment variables are set in .env (including Prisma `DATABASE_URL`)
3. Install dependencies: `npm install` (if package-lock.json updated)
4. Verify Prisma Client is synced: `npm run prisma:generate` (inside backend)
5. Start backend: `npm run dev` (from backend folder)
6. Start frontend: `npm start` (from frontend folder)

### Managing the Database (Prisma)
- **View/Edit Data**: Run `npm run prisma:studio` in the backend folder to open the visual UI at `http://localhost:5555`.
- **Change Schema**: Edit `backend/prisma/schema.prisma`.
- **Apply Schema Changes**: Run `npm run prisma:migrate` (inside backend) to create and apply a migration.

### When Adding Features
1. Create feature branch: `git checkout -b feature/featureName`
2. Make changes following code standards
3. If database models changed, run the Prisma migration
4. Test locally
5. Create pull request with clear description

### When Debugging
- Check backend console for API errors
- Check browser console for frontend errors
- Use Network tab in DevTools to inspect API calls
- Verify .env variables are set correctly

---

## LLM Continuation Instructions

### If Continuing This Project
1. **Read This File First** - Understand the project structure and context
2. **Check Current Status** - Look at completed items above
3. **Review Recent Changes** - Check git history for recent work
4. **Understand Architecture** - Review existing code patterns in components/ and controllers/
5. **Follow Conventions** - Use established naming and code patterns
6. **Update This File** - Add completed tasks and new patterns discovered

### Questions to Ask
- What feature or bug fix are we working on?
- Which part of the stack (frontend/backend)?
- Are there specific design requirements?
- What's the user story or acceptance criteria?

### Common LLM Tasks
- Generate new components following React patterns
- Create API endpoints and controllers
- Set up database models and migrations
- Fix bugs and refactor code
- Add validation and error handling
- Write tests for critical functions

---

## Integration Points

### Frontend ↔ Backend Communication
- Base API URL: `http://localhost:5000/api`
- Authentication: Bearer token in Authorization header
- Error handling: Standardized error response format
- CORS: Configured to allow frontend origin

### Database Connection (Prisma & PostgreSQL)
- PostgreSQL database URL configured in backend `DATABASE_URL` (.env).
- Prisma configuration and schema defined in `backend/prisma/schema.prisma`.
- The Prisma Client is imported as a singleton from `backend/src/config/prismaClient.js`.
- Use `npm run prisma:studio` to visually inspect database changes during development.

---

## Future Enhancements (Placeholders)
- Real-time notifications (Socket.io)
- Payment integration (Stripe/PayPal)
- Advanced analytics dashboard
- Mobile app version
- AI-powered service recommendations
- Video consultation support for vet services

---

## Additional Resources

### Documentation Links
- React Docs: https://react.dev
- Node.js Docs: https://nodejs.org/docs
- Express Docs: https://expressjs.com
- MongoDB Docs: https://docs.mongodb.com (if using MongoDB)

### Setup Guides
- See main README.md for installation and running instructions

---

**Document Version**: 1.1
**Last Updated**: February 6, 2026
**Next Review**: As project develops with new features
