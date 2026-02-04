# Les Pet Services

A comprehensive full-stack web application for managing pet care services. This project is built with React (Frontend) and Node.js/Express (Backend) and serves as a platform where pet owners can book various pet care services and service providers can manage their offerings.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running the Application](#running-the-application)

---

## Project Overview

Les Pet Services is a comprehensive web platform designed to manage and provide various pet care services. The platform connects pet owners with professional pet care providers, offering services including:

- **Pet Walking**: Professional dog walking and exercise services
- **Pet Sitting**: Reliable in-home pet care while owners are away
- **Pet Taxi**: Safe transportation services for pets
- **Pet Grooming**: Professional grooming and hygiene services
- **Veterinary Consultations**: Online consultation booking system
- **Pet Training**: Behavior and obedience training services

The application aims to simplify pet care service management while ensuring quality and safety standards for all pets.

---

## Tech Stack

### Frontend
- **React** (v18.2.0) - UI library for building interactive user interfaces
- **React Router** (v6.17.0) - Client-side routing for navigation
- **Axios** (v1.6.2) - HTTP client for API communication
- **React Scripts** - Build tools and development server

### Backend
- **Node.js** - JavaScript runtime for server-side development
- **Express.js** (v4.18.2) - Web application framework
- **JWT (jsonwebtoken)** - Authentication and authorization
- **bcryptjs** - Password hashing and security
- **CORS** - Cross-Origin Resource Sharing for frontend communication
- **Nodemailer** - Email notifications

### Database (To be configured)
- **MongoDB** or **PostgreSQL** - Persistent data storage

---

## Prerequisites

### What You Need Before Starting
Before you begin, make sure you have:

1. **A Code Editor** - Download and install:
   - [Visual Studio Code](https://code.visualstudio.com/) (Recommended)
   - Or any text editor of your choice (Sublime Text, Atom, etc.)

2. **Git** - For cloning the repository:
   - [Download Git](https://git-scm.com/)
   - Verify installation: Open Command Prompt/PowerShell and type `git --version`

3. **Node.js & npm** - See **Step 1: Install Node.js** below

---

## Project Structure

```
les-pet-services/
├── frontend/                    # React Frontend Application
│   ├── public/                  # Static files
│   ├── src/
│   │   ├── components/          # Reusable React components
│   │   ├── pages/               # Page components (Home, Services, Booking, etc.)
│   │   ├── services/            # API communication services
│   │   ├── utils/               # Helper functions and utilities
│   │   ├── App.jsx              # Main App component
│   │   └── index.jsx            # Entry point
│   ├── package.json             # Frontend dependencies
│   └── .gitignore
│
├── backend/                     # Node.js/Express Backend Application
│   ├── src/
│   │   ├── config/              # Configuration files (database, environment)
│   │   ├── controllers/         # Business logic for handling requests
│   │   ├── middleware/          # Express middleware (auth, validation)
│   │   ├── models/              # Database schemas/models
│   │   ├── routes/              # API route definitions
│   │   ├── utils/               # Helper functions
│   │   └── server.js            # Entry point
│   ├── package.json             # Backend dependencies
│   ├── .env.example             # Example environment variables
│   └── .gitignore
│
├── README.md                    # This file (GitHub README)
├── AI-README.md                 # Comprehensive LLM context documentation
└── .gitignore
```

---

## Getting Started

### Prerequisites
1. Install [Node.js LTS](https://nodejs.org/) (includes npm)
2. Install [Git](https://git-scm.com/)
3. A code editor like [VS Code](https://code.visualstudio.com/)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd les-pet-services
```

2. Setup Backend:
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

3. Setup Frontend (in a new terminal):
```bash
cd frontend
npm install
npm start
```

The frontend will open at `http://localhost:3000` and backend runs on `http://localhost:5000`.

## Running the Application

#### Terminal 1 (Backend):
```bash
cd les-pet-services/backend
npm run dev
```

#### Terminal 2 (Frontend):
```bash
cd les-pet-services/frontend
npm start
```

Then open your browser to `http://localhost:3000`

---

## Available Scripts

### Frontend Scripts

In the `frontend` folder, you can run:

- **`npm start`** - Runs the development server at `http://localhost:3000`
- **`npm run build`** - Creates a production-ready build in the `build` folder
- **`npm test`** - Runs tests (if configured)
- **`npm run eject`** - Ejects from Create React App (⚠️ This is irreversible - avoid unless necessary)

### Backend Scripts

In the `backend` folder, you can run:

- **`npm run dev`** - Runs the development server with automatic restart on file changes (uses nodemon)
- **`npm start`** - Runs in production mode
- **`npm test`** - Runs tests (if configured)

---

## API Documentation

The backend provides a RESTful API with the following endpoints:

| Resource | Base URL |
|----------|----------|
| Services | `/api/services` |
| Users | `/api/users` |
| Bookings | `/api/bookings` |
| Authentication | `/api/auth` |

Detailed API documentation will be added as the project develops.

---

## License

This project is open source and available under the MIT License.

---

## Support

Review [AI-README.md](AI-README.md) for technical context or open an issue on GitHub.

---

**Last Updated**: February 4, 2026
**Version**: 1.0.0
