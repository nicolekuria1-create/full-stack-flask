# MVP Scope - Phase 3 (Auth + User Data)

## In Scope (Must Have)
- Session-based authentication.
- User registration, login, logout, current user check.
- Two resources:
  - Tasks (user-owned)
  - Categories (user-owned or shared, choose one)
- Protected backend routes under /api namespace.
- Frontend route protection for authenticated pages.
- Full CRUD for tasks.
- Minimum CRUD for categories (create/read/delete or full CRUD).

## Out of Scope (Won't Build in MVP)
- Team collaboration / shared boards.
- Real-time updates.
- File uploads.
- AI assistant features.

## Data Ownership Rules
- Task.user_id must match current session user id.
- Category.user_id must match current session user id (if user-owned).
- No endpoint may leak another user’s records.

## Endpoint Completion Criteria
- Every protected endpoint returns:
  - 401 when not logged in.
  - 404/403 when logged in user does not own the record.

## Frontend Completion Criteria
- Unauthenticated users can only access public/auth pages.
- Authenticated users can access dashboard and resources.
- On refresh, session is restored via /api/auth/me.

## Testing Checklist
- Register/login/logout flow verified.
- Authorization checks verified with two accounts.
- CRUD operations verified for owned data.
- Validation errors are user-readable.

## Stretch If Time Remains
- Reflections linked to tasks.
- Search and filter UI improvements.
- Deployment hardening and analytics.
