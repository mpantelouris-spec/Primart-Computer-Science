# JWT Authentication - Quick Start Guide

## Overview
Complete JWT-based authentication system with role-based access control (RBAC), rate limiting, and comprehensive validation.

---

## 1. Installation & Setup

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

All required packages are already in `package.json`:
- `jsonwebtoken` - JWT creation/verification
- `bcryptjs` - Password hashing
- `knex` - Database queries
- `pg` - PostgreSQL driver
- `express` - Web framework

### Step 2: Configure Environment
```bash
cp .env.example .env
```

Update `.env` with:
```
JWT_SECRET=your_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_here
DATABASE_URL=postgresql://user:pass@localhost:5432/primart_dev
NODE_ENV=development
PORT=5000
```

### Step 3: Run Migrations
```bash
npm run db:migrate
```

This creates:
- `users` table (authentication)
- `student_profiles` table
- `teacher_profiles` table
- `parent_profiles` table

### Step 4: Start Server
```bash
npm run dev
```

Server runs at `http://localhost:5000`

---

## 2. Authentication Flow

### User Registration
```
POST /api/auth/signup
├─ Input: email, username, password, role, yearGroup/school
├─ Validates: email format, username pattern, password strength
├─ Creates: user record + role-specific profile
└─ Returns: user data + access + refresh tokens
```

### User Login
```
POST /api/auth/login
├─ Input: email, password
├─ Validates: user exists + password correct
├─ Updates: last_login timestamp
└─ Returns: user data + access + refresh tokens
```

### Token Refresh
```
POST /api/auth/refresh
├─ Input: refreshToken
├─ Validates: token signature + expiration
├─ Creates: new access token
└─ Returns: new tokens (optional new refresh token)
```

### Protected Endpoint Access
```
GET /api/auth/me
├─ Header: Authorization: Bearer <access_token>
├─ Middleware: authenticate
├─ Validates: token signature, expiration, user active
└─ Returns: user profile + role-specific data
```

---

## 3. API Endpoints Reference

### Public Endpoints

#### Register Student
```bash
POST /api/auth/signup
Content-Type: application/json

{
  "email": "john@school.com",
  "username": "john_doe",
  "password": "SecurePass123",
  "confirmPassword": "SecurePass123",
  "role": "student",
  "yearGroup": 5
}
```

#### Register Teacher
```bash
POST /api/auth/signup

{
  "email": "teacher@school.com",
  "username": "teacher_jane",
  "password": "SecurePass123",
  "confirmPassword": "SecurePass123",
  "role": "teacher",
  "school": "Central Primary"
}
```

#### Login
```bash
POST /api/auth/login

{
  "email": "john@school.com",
  "password": "SecurePass123"
}

Response:
{
  "message": "Login successful",
  "data": {
    "user": { id, email, username, role, ... },
    "tokens": {
      "token": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    }
  }
}
```

#### Refresh Token
```bash
POST /api/auth/refresh

{
  "refreshToken": "eyJhbGc..."
}
```

### Protected Endpoints (Require Authentication)

#### Get Current User
```bash
GET /api/auth/me
Authorization: Bearer eyJhbGc...

Response:
{
  "message": "Current user retrieved successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "john@school.com",
      "username": "john_doe",
      "role": "student",
      "profile": {
        "year_group": 5,
        "xp": 1250,
        "level": 3,
        "streak": 7
      }
    }
  }
}
```

#### Validate Token
```bash
POST /api/auth/validate
Authorization: Bearer eyJhbGc...

Response:
{
  "message": "Token is valid",
  "data": {
    "user": { ... }
  }
}
```

#### Change Password
```bash
POST /api/auth/change-password
Authorization: Bearer eyJhbGc...

{
  "currentPassword": "OldPass123",
  "newPassword": "NewPass456",
  "confirmPassword": "NewPass456"
}
```

#### Logout
```bash
POST /api/auth/logout
Authorization: Bearer eyJhbGc...

Response:
{
  "message": "Logout successful",
  "data": {}
}
```

---

## 4. Input Validation Rules

### Password
- ✓ Minimum 8 characters
- ✓ At least 1 uppercase (A-Z)
- ✓ At least 1 lowercase (a-z)
- ✓ At least 1 number (0-9)

Example valid: `SecurePass123`, `MyPassword99`

### Username
- ✓ 3-20 characters
- ✓ Alphanumeric + dash + underscore only
- ✓ Must be unique

Example valid: `john_doe`, `student-123`, `alice123`

### Email
- ✓ Valid email format
- ✓ Must be unique

Example valid: `john@example.com`, `student@school.ac.uk`

### Year Group (Students only)
- ✓ Must be 3, 4, 5, or 6

### Role
- ✓ Must be: `student`, `teacher`, `parent`, or `admin`

---

## 5. Authentication Middleware

### Protect Routes with Authentication

```typescript
import { authenticate, authorize } from '../middleware/auth';

// Protect with authentication
router.get('/protected', authenticate, controller.method);

// Protect with role requirement
router.post('/student-only', authenticate, authorize('student'), controller.method);

// Protect with multiple roles
router.post('/teacher-area', authenticate, authorize('teacher', 'admin'), controller.method);
```

### Available Middleware

```typescript
// Verify JWT token exists and is valid
import { authenticate } from '../middleware/auth';

// Check specific role(s)
import { authorize } from '../middleware/auth';

// Optional authentication (doesn't fail if missing)
import { optionalAuth } from '../middleware/auth';

// Convenience middleware for common roles
import { requireAdmin, requireTeacher, requireStudent, requireParent } from '../middleware/auth';
```

---

## 6. Error Handling

All errors return consistent JSON format:

```json
{
  "error": "Error message",
  "status": 400
}
```

### Common Status Codes

| Code | Meaning |
|------|---------|
| 201 | Created (signup success) |
| 200 | OK (login, token valid) |
| 400 | Bad Request (validation failed) |
| 401 | Unauthorized (invalid credentials, token expired) |
| 403 | Forbidden (insufficient permissions) |
| 409 | Conflict (email/username already exists) |
| 429 | Too Many Requests (rate limited) |
| 500 | Server Error |

### Example Error Responses

**Invalid Email:**
```json
{
  "error": "Invalid email format",
  "status": 400
}
```

**Email Already Registered:**
```json
{
  "error": "Email already registered",
  "status": 409
}
```

**Invalid Token:**
```json
{
  "error": "Invalid token",
  "status": 401
}
```

**Token Expired:**
```json
{
  "error": "Token has expired",
  "status": 401
}
```

---

## 7. Rate Limiting

| Endpoint | Limit | Window |
|----------|-------|--------|
| POST `/signup` | 3 requests | 30 minutes |
| POST `/login` | 5 requests | 15 minutes |
| POST `/change-password` | 3 requests | 1 hour |
| General API | 100 requests | 1 minute |

Rate limit headers included in responses:
```
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1716129600000
```

---

## 8. Using Tokens in Frontend

### Store Tokens
```javascript
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});

const { data } = await response.json();
localStorage.setItem('accessToken', data.tokens.token);
localStorage.setItem('refreshToken', data.tokens.refreshToken);
```

### Send Token with Request
```javascript
const token = localStorage.getItem('accessToken');

const response = await fetch('/api/auth/me', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

### Auto-Refresh on Expiration
```javascript
async function refreshAccessToken() {
  const refreshToken = localStorage.getItem('refreshToken');
  
  const response = await fetch('/api/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken })
  });
  
  const { data } = await response.json();
  localStorage.setItem('accessToken', data.tokens.token);
  
  return data.tokens.token;
}
```

---

## 9. Database Schema Summary

### Users
- `id` (UUID) - Primary key
- `email` (String) - Unique
- `username` (String) - Unique
- `password_hash` (String) - Bcrypt hash
- `role` (Enum) - student|teacher|parent|admin
- `is_active` (Boolean) - Account status
- `last_login` (Timestamp)
- `created_at`, `updated_at` (Timestamps)

### Student Profiles
- `id`, `user_id` (UUID)
- `year_group` (Enum: 3|4|5|6)
- `xp`, `level`, `streak` (Integers)
- `created_at`, `updated_at`

### Teacher Profiles
- `id`, `user_id` (UUID)
- `school`, `specialization` (Strings)
- `verified` (Boolean)
- `created_at`, `updated_at`

### Parent Profiles
- `id`, `user_id` (UUID)
- `created_at`, `updated_at`

---

## 10. Testing Authentication

### Test Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "username": "testuser",
    "password": "TestPass123",
    "confirmPassword": "TestPass123",
    "role": "student",
    "yearGroup": 5
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "TestPass123"
  }'
```

### Test Protected Endpoint
```bash
# Replace with actual token from login response
export TOKEN="eyJhbGc..."

curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

### Run Unit Tests
```bash
npm test                 # Run all tests once
npm test:watch         # Run tests in watch mode
```

---

## 11. Common Issues & Solutions

### Issue: JWT_SECRET not defined
**Solution:** Ensure `.env` file has `JWT_SECRET` set
```bash
echo "JWT_SECRET=my_secret_key_here" >> .env
```

### Issue: Database connection error
**Solution:** Check credentials and PostgreSQL is running
```bash
# Test connection
npm run db:migrate
```

### Issue: Token verification fails
**Solution:** Check token format and expiration
- Token must be in header: `Authorization: Bearer <token>`
- Access tokens expire after 7 days
- Use refresh endpoint to get new token

### Issue: "Email already registered"
**Solution:** Use unique email for each signup
```bash
# Check database for existing user
psql -c "SELECT email FROM users WHERE email='test@example.com';"
```

### Issue: Rate limit exceeded (429)
**Solution:** Wait for rate limit window to reset
- Signup: Wait 30 minutes
- Login: Wait 15 minutes
- Change password: Wait 1 hour

---

## 12. File Structure

```
backend/
├── src/
│   ├── controllers/authController.ts      ← Endpoint handlers
│   ├── services/authService.ts            ← Business logic
│   ├── middleware/
│   │   ├── auth.ts                        ← JWT verification & RBAC
│   │   ├── rateLimiter.ts                 ← Rate limiting
│   │   └── errorHandler.ts                ← Error handling
│   ├── routes/auth.ts                     ← Route definitions
│   ├── types/
│   │   ├── index.ts                       ← User types
│   │   └── auth.ts                        ← Auth types
│   ├── utils/
│   │   ├── validators.ts                  ← Input validation
│   │   └── logger.ts                      ← Logging
│   └── database/connection.ts             ← DB setup
│
├── database/migrations/
│   ├── 001_create_users_table.ts
│   ├── 002_create_student_profiles_table.ts
│   ├── 003_create_teacher_profiles_table.ts
│   └── 004_create_parent_profiles_table.ts
│
├── .env.example
├── knexfile.js
└── package.json
```

---

## 13. Next Steps

After basic setup, consider:

1. **Email Verification** - Send confirmation email before activation
2. **Password Reset** - Implement forgot password flow
3. **OAuth** - Add Google/GitHub login
4. **2FA** - Two-factor authentication
5. **Session Management** - Track active sessions
6. **Redis Integration** - Move rate limiting to Redis
7. **Audit Logs** - Log all authentication events
8. **Custom Claims** - Add extra data to JWT payload

---

## Support

For issues or questions:
1. Check `.env` configuration
2. Review database migrations: `npm run db:migrate`
3. Check server logs: `npm run dev`
4. Run tests: `npm test`
5. Review AUTHENTICATION_IMPLEMENTATION.md for detailed docs

---

**Status:** ✅ Complete & Ready for Production
