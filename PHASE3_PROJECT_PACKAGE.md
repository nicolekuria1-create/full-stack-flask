# Phase 3 Capstone Package: Auth + Production Readiness

## 1) Project Pitch (Part 1)

### Project Title
FlowDesk: Personal Workflow and Task Reflection Manager

### Business Problem
Early-career professionals and students often use scattered tools (notes app, to-do app, chat reminders) to track work. This causes missed deadlines, low accountability, and poor visibility into personal productivity trends.

### Proposed Solution
FlowDesk is a secure full-stack web application where each user can:
- Manage tasks with status, due dates, and priorities.
- Write short daily reflections linked to completed tasks.
- Review personal progress in one dashboard.

The app solves a clear user need by combining execution (tasks) and learning (reflections) in a single workflow.

### Why This Is a Strong Capstone
- Demonstrates secure authentication and authorization.
- Uses user-owned data relationships (tasks and reflections belong to a user).
- Includes practical REST API design, relational data modeling, and frontend state management.
- Has realistic product value and can be expanded for portfolio depth.

---

## 2) MVP Discussion (Part 2)

### Authentication Strategy
Session-based authentication with Flask sessions and secure cookie configuration.

Rationale:
- Simpler integration with Flask + React for same-domain deployment.
- Good security defaults when using HttpOnly cookies and CSRF protections.
- Matches course reminder for frontend proxy and route namespacing.

### MVP Features (2-week realistic scope)
- User registration, login, logout, and session check.
- Resource A: Tasks (user-owned).
- Resource B: Categories (global or user-owned, depending on scope).
- Task filtering by status/priority.
- Reflection notes attached to tasks (optional in MVP, core stretch if needed).
- Protected frontend routes (dashboard, task pages).

### Out of Scope for MVP (Stretch)
- File uploads.
- AI-generated productivity insights.
- Team/shared workspaces.
- Push notifications.

### Success Criteria
- Users can only view/edit/delete their own tasks.
- Unauthenticated users cannot access protected API routes.
- Frontend session persistence works across refresh.
- Validation and error handling are consistent and user-friendly.

---

## 3) Technical Design (Part 3)

### Recommended Stack
- Backend: Flask, Flask-SQLAlchemy, Flask-Migrate, Flask-CORS, bcrypt/passlib.
- Frontend: React + React Router.
- Database: PostgreSQL (SQLite for local dev optional).

### Core Entities

#### User
- id (PK)
- username (unique)
- email (unique)
- password_hash
- created_at

#### Category
- id (PK)
- name
- user_id (FK -> users.id) [if user-owned categories]

#### Task
- id (PK)
- title
- description
- status (todo | in_progress | done)
- priority (low | medium | high)
- due_date
- user_id (FK -> users.id)
- category_id (FK -> categories.id, nullable)
- created_at

#### Reflection (optional MVP / strong stretch)
- id (PK)
- content
- task_id (FK -> tasks.id)
- user_id (FK -> users.id)
- created_at

### Relationship Rules
- One User has many Tasks.
- One User has many Categories.
- One Task may have one Category.
- One Task may have many Reflections.
- Every user-owned row must enforce ownership at query time.

### API Route Namespacing
Use /api/* for backend endpoints.

Auth routes:
- POST /api/auth/register
- POST /api/auth/login
- DELETE /api/auth/logout
- GET /api/auth/me

Task routes:
- GET /api/tasks
- POST /api/tasks
- GET /api/tasks/:id
- PATCH /api/tasks/:id
- DELETE /api/tasks/:id

Category routes:
- GET /api/categories
- POST /api/categories
- PATCH /api/categories/:id
- DELETE /api/categories/:id

### Access Control Rules
- All /api/tasks and /api/categories routes require authenticated user.
- Query by both id and current_user.id to prevent horizontal privilege escalation.
- Return 401 for unauthenticated requests.
- Return 404 when an authenticated user requests another user’s resource (safer than exposing existence).

### Security Requirements
- Store passwords with bcrypt hash only.
- Never return password_hash in API responses.
- Set session cookie flags in production:
  - SESSION_COOKIE_HTTPONLY=True
  - SESSION_COOKIE_SECURE=True (HTTPS only)
  - SESSION_COOKIE_SAMESITE="Lax" (or "Strict" as needed)
- Use CSRF protection if state-changing requests rely on cookies.
- Validate input on both frontend and backend.
- Use environment variables for secrets and DB URL.

### Frontend Architecture
Routes:
- /login
- /register
- /dashboard
- /tasks
- /tasks/:id

Auth flow:
1. App boot calls GET /api/auth/me.
2. If user exists, set auth context.
3. ProtectedRoute blocks private pages for guests.
4. Login/Register pages redirect authenticated users to dashboard.

State organization:
- AuthContext: user + login/logout/register helpers.
- Task hooks or context: fetch, create, update, delete, filter.

---

## 4) Implementation Checklist (Build Order)

### Backend
1. Add User model with password hashing helpers.
2. Add Task and Category models with user_id foreign keys.
3. Generate and apply migrations.
4. Build auth endpoints (register/login/logout/me).
5. Create auth_required decorator (or helper) for protected routes.
6. Build user-scoped CRUD for tasks.
7. Build user-scoped CRUD for categories.
8. Add serialization that excludes sensitive fields.
9. Add centralized error responses.

### Frontend
1. Add AuthContext and session bootstrap (me endpoint).
2. Build Login and Register pages.
3. Implement ProtectedRoute.
4. Build Task list/create/edit/delete UI.
5. Build Category management UI.
6. Add loading and error states.
7. Add route guards and redirects.

### Integration/Deployment
1. Configure React proxy for local dev if using session auth.
2. Ensure backend routes are under /api namespace.
3. Build React app and serve static files from Flask in production.
4. Test cookie/session behavior on deployed HTTPS domain.

---

## 5) API Response Examples

### POST /api/auth/login (success)
{
  "id": 7,
  "username": "alice",
  "email": "alice@example.com"
}

### GET /api/tasks
[
  {
    "id": 12,
    "title": "Submit project brief",
    "status": "in_progress",
    "priority": "high",
    "due_date": "2026-12-05",
    "category": {"id": 2, "name": "School"}
  }
]

### Unauthorized example
{
  "error": "Unauthorized"
}

---

## 6) Testing Plan

### Backend tests
- Auth:
  - Register creates user with hashed password.
  - Login sets session.
  - me returns current user when authenticated.
  - logout clears session.
- Authorization:
  - User A cannot read/update/delete User B task.
- Validation:
  - Missing required fields return 400.

### Frontend tests/manual QA
- Guest is redirected from /dashboard to /login.
- Authenticated user stays logged in after refresh.
- CRUD updates UI immediately and persists after reload.
- Error banners display API failures cleanly.

---

## 7) Demo Script (Part 4)

1. Show register and login.
2. Create categories and tasks for User A.
3. Log out and register/login as User B.
4. Show User B cannot see User A data.
5. Attempt direct URL/API access to another user task; show 404/401 handling.
6. Show edit/delete lifecycle for own tasks.
7. Wrap with architecture explanation and next improvements.

---

## 8) Reflection Prompts (for written submission)

- Why did you choose session-based auth over JWT (or vice versa)?
- Where did you enforce authorization in the backend?
- What tradeoffs did you make to keep scope realistic?
- What would you improve with one more week?
- Which part best demonstrates production readiness?

---

## 9) Stretch Features (Optional)

- Reflection analytics dashboard (completion trends by week).
- OpenAI summarization for daily reflections.
- File attachment per task.
- Soft-delete and restore archive.
- Role-based admin for moderation.
