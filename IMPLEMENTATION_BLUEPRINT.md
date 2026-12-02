# Implementation Blueprint (Flask + React, Session Auth)

## Backend Blueprint

### Recommended structure
- backend/
  - app.py
  - config.py
  - models.py
  - routes/
    - auth.py
    - tasks.py
    - categories.py
  - utils/
    - auth.py
  - migrations/

### User model essentials
- Columns:
  - id
  - username (unique)
  - email (unique)
  - password_hash
- Methods:
  - set_password(plain_text)
  - check_password(plain_text)

Use werkzeug security helpers:
- generate_password_hash
- check_password_hash

### Session handling
- On login:
  - session["user_id"] = user.id
- On logout:
  - session.pop("user_id", None)
- me endpoint:
  - read session user_id and return safe user JSON

### Auth decorator pattern
Create `login_required` decorator to:
- Verify session["user_id"] exists.
- Return {"error": "Unauthorized"}, 401 if missing.

### Ownership-safe query pattern
Never query a resource by id alone.
Do this:
- Task.query.filter_by(id=task_id, user_id=current_user_id).first()

This prevents users from reading/updating/deleting other users’ records.

### Validation
- Validate required fields in POST/PATCH.
- Restrict enum-like values (status, priority).
- Return predictable error JSON.

### Production security config (Flask)
- SECRET_KEY from env
- SESSION_COOKIE_HTTPONLY = True
- SESSION_COOKIE_SECURE = True (production)
- SESSION_COOKIE_SAMESITE = "Lax"

### CORS/session config for local split frontend/backend
If frontend runs on a different local port:
- CORS supports credentials
- frontend fetch includes credentials: "include"

If frontend is proxied/same-origin during dev, this is simpler.

---

## Frontend Blueprint

### Recommended structure
- frontend/src/
  - context/AuthContext.jsx
  - components/ProtectedRoute.jsx
  - pages/Login.jsx
  - pages/Register.jsx
  - pages/Dashboard.jsx
  - pages/Tasks.jsx
  - api/client.js

### API client defaults
- Base URL: /api
- Include credentials in all requests.

### Auth context responsibilities
- user state
- loading state for session bootstrap
- methods: login, register, logout, refreshMe
- boot sequence: call /api/auth/me once on app load

### ProtectedRoute behavior
- If loading: show spinner
- If no user: redirect to /login
- Else render child route

### Task UX requirements
- Create task form
- Task table/list with edit and delete
- Filter by status and priority
- Empty state messaging

### Error handling
- Centralize API error extraction.
- Show friendly messages on forms and page-level fetch failures.

---

## Deployment Blueprint

### Single-domain deployment idea
- Build React static assets.
- Serve from Flask static folder.
- Keep API routes under /api.

This avoids frontend/backend domain split and simplifies sessions.

### Checklist before demo
- Two real user accounts tested.
- Ownership protection tested via direct URL attempts.
- Logout invalidates protected API access.
- README includes setup, env vars, and API route list.

---

## Suggested README Sections
- Project overview + problem solved
- Features
- Tech stack
- ERD screenshot
- API endpoints
- Auth flow
- Local setup
- Deployment URL
- Demo video link
- Known limitations + next steps
