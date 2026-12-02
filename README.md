# FlowDesk Capstone (Flask + React + Auth)

FlowDesk is a full-stack productivity app built for a Phase 3 capstone. It supports secure user authentication, user-specific data access, and full CRUD workflows for personal tasks and reflection notes.

## Project Description
This app solves the common problem of fragmented personal productivity tools by combining action planning (tasks) and reflection tracking (notes) in one secure dashboard.

## Core Features
- Session-based authentication with secure cookie settings.
- Register, login, logout, and current-user session check.
- Two REST resources:
  - Tasks (user-owned, full CRUD)
  - Notes (user-owned, full CRUD)
- Authorization checks to ensure users can only access their own records.
- Protected frontend routes using auth state from backend session.
- Responsive React interface with filters and dashboard summary.

## Tech Stack
- Backend: Flask, Flask-SQLAlchemy, Flask-Migrate, Flask-CORS
- Frontend: React, React Router, Vite
- Database: SQLite by default (can switch to PostgreSQL via DATABASE_URL)

## Project Structure
- backend/
  - app.py
  - config.py
  - extensions.py
  - models.py
  - routes/auth.py
  - routes/tasks.py
  - routes/notes.py
  - utils/auth.py
- frontend/
  - src/App.jsx
  - src/context/AuthContext.jsx
  - src/pages/*
  - src/components/*
  - src/api/client.js

## Setup and Run Instructions

### 1) Clone and enter project
- git clone <your-repo-url>
- cd "full stack flask"

### 2) Backend setup
- cd backend
- python -m venv .venv
- .venv\Scripts\activate
- pip install -r requirements.txt

Create a .env file in backend/ (copy from .env.example):
- FLASK_ENV=development
- SECRET_KEY=replace_with_strong_secret
- DATABASE_URL=sqlite:///capstone.db
- FRONTEND_ORIGIN=http://localhost:5173

Initialize database:
- flask --app app db init
- flask --app app db migrate -m "Initial schema"
- flask --app app db upgrade

Run backend server:
- flask --app app run --port 5555

### 3) Frontend setup
Open a new terminal:
- cd frontend
- npm install
- npm run dev

Frontend runs on http://localhost:5173 and proxies /api calls to backend on port 5555.

## API Overview
Auth:
- POST /api/auth/register
- POST /api/auth/login
- DELETE /api/auth/logout
- GET /api/auth/me

Tasks:
- GET /api/tasks
- POST /api/tasks
- GET /api/tasks/:id
- PATCH /api/tasks/:id
- DELETE /api/tasks/:id

Notes:
- GET /api/notes
- POST /api/notes
- GET /api/notes/:id
- PATCH /api/notes/:id
- DELETE /api/notes/:id

## Security and Authorization
- Passwords are hashed (Werkzeug hash helpers).
- Session auth uses HttpOnly cookie.
- API routes are namespaced under /api.
- Protected routes enforce login.
- Ownership checks are enforced at query level (id + user_id).

## Deployment Notes
- Build frontend: npm run build
- Serve static build from Flask in production (recommended single-domain setup)
- Set:
  - SECRET_KEY
  - DATABASE_URL
  - SESSION_COOKIE_SECURE=True (automatic when FLASK_ENV=production)

## Optional Submission Additions
- Add deployed URL (Render or similar)
- Add short demo video link
- Add ERD diagram screenshot

## Author
- Your Name
