# API Routes Reference (Starter Template)

```html
<api_routes_reference>
**API Configuration**:
- Base URL: `${API_BASE_URL}` (e.g., `http://localhost:5000`)
- Prefix: optional `${API_PREFIX}` (e.g., `/api`), adjust routes accordingly
- Authentication policy: configurable; example assumes cookie-based auth with CSRF

**Authentication Routes (`${API_PREFIX}/auth` or `/auth`)**:
- GET `/auth/csrf-token` - Get CSRF token (public)
- POST `/auth/login` - User login
- POST `/auth/register` - User registration  
- POST `/auth/logout` - User logout

**User Management Routes (`${API_PREFIX}/users`)**:
- GET `/users` - Get all users
- POST `/users` - Create user
- GET `/users/:id` - Get user by ID
- PUT `/users/:id` - Update user
- DELETE `/users/:id` - Delete user
- GET `/users/settings` - Get user settings (auth required)
- PUT `/users/settings` - Update profile (auth required)
- POST `/users/avatar` - Upload avatar (auth required, multipart/form-data)
- GET `/users/avatar/:filename` - Serve avatar image

**3rd-Party Integration (Placeholder)**:
- POST `${API_PREFIX}/integrations/sms/send` - Send SMS (placeholder)
- POST `${API_PREFIX}/integrations/email/send` - Send email (placeholder)
- GET `${API_PREFIX}/integrations/sms/status/:messageId` - Check SMS delivery status (placeholder)

**Activity Routes (`${API_PREFIX}/activity`)**:
- GET `/activity` - Get activity for authenticated user (auth required)
- DELETE `/activity/:id` - Delete specific activity entry (auth required)
- DELETE `/activity` - Clear all activity history (auth required)

**Dashboard Routes (`${API_PREFIX}/dashboard`)**:
- GET `/dashboard/stats` - Get dashboard statistics (auth required)

**Security Routes (`${API_PREFIX}/security`)**:
- GET `/security/dashboard` - Security dashboard (admin role required)
- GET `/security/events` - Security events (admin role required)
- POST `/security/clear-events` - Clear old security events (admin role required)

**File Upload Specifications**:
- Avatar uploads: Images only, 5MB limit

**Upload Directory Structure**:
- `${UPLOADS_DIR}/avatars/`

**Authentication Notes**:
- Public endpoints typically include CSRF token fetch, login, register, logout, password reset, and OAuth callbacks
- Admin-only routes typically reside under `${API_PREFIX}/security/*`
- If using cookies, ensure CSRF protection and same-site settings
- File upload routes use multipart/form-data

**Data Models Schema**:
- **User**: id, name fields, email, phone, address, profilePic, settings{preferences, appearance, notifications

**Environment Variables**:
- **Backend**: NODE_ENV, API_PORT, DATABASE_URL, JWT_SECRET, CORS_ORIGIN, API_PREFIX, UPLOADS_DIR
- **Frontend**: VITE_API_BASE_URL
- **Optional**: OAUTH_*, SMTP_* (placeholders)
</api_routes_reference>
```
