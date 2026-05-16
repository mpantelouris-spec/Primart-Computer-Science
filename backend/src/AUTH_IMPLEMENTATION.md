# JWT Authentication System Implementation

## Overview
Complete JWT-based authentication system for Primart backend with the following features:
- User signup with role-specific profiles
- User login with JWT tokens
- Token refresh mechanism
- Password hashing with bcryptjs
- Role-based access control (RBAC)
- Rate limiting on auth endpoints
- Input validation and error handling

## Architecture

### Directory Structure
```
backend/src/
├── controllers/
│   └── authController.ts          # Request handlers
├── services/
│   └── authService.ts             # Business logic & token generation
├── middleware/
│   ├── auth.ts                    # JWT verification & RBAC
│   ├── rateLimiter.ts             # Rate limiting
│   └── errorHandler.ts            # Error handling
├── database/
│   └── connection.ts              # Knex database connection
├── routes/
│   └── auth.ts                    # Auth endpoints
├── types/
│   ├── index.ts                   # Domain types
│   └── auth.ts                    # Auth-specific types
├── utils/
│   ├── validators.ts              # Input validation functions
│   ├── logger.ts                  # Pino logger
│   └── testHelpers.ts             # Testing utilities
├── docs/
│   └── AUTH_API.md                # API documentation
└── tests/
    └── authService.test.ts        # Unit tests
```

## Core Components

### 1. AuthService (`services/authService.ts`)
Handles all authentication business logic:
- `hashPassword()` - Hash passwords with bcryptjs
- `comparePassword()` - Verify password against hash
- `generateAccessToken()` - Create JWT access token
- `generateRefreshToken()` - Create JWT refresh token
- `generateTokens()` - Generate both tokens
- `verifyToken()` - Verify and decode JWT
- `signup()` - Create user with role-specific profile
- `login()` - Authenticate user
- `refreshToken()` - Generate new access token
- `getCurrentUser()` - Get user with profile data
- `logout()` - Invalidate session
- `changePassword()` - Change user password
- `validateUser()` - Check if user is active

### 2. AuthController (`controllers/authController.ts`)
Handles HTTP requests and responses:
- `signup()` - Register new user
- `login()` - Authenticate user
- `refresh()` - Refresh access token
- `logout()` - Logout user
- `getCurrentUser()` - Get current user info
- `changePassword()` - Change user password
- `validate()` - Check if token is valid

### 3. Authentication Middleware (`middleware/auth.ts`)
JWT verification and authorization:
- `authenticate()` - Verify JWT token from Authorization header
- `optionalAuth()` - Optional authentication (no error if missing)
- `authorize()` - Role-based access control
- `requireAdmin()` - Admin-only access
- `requireTeacher()` - Teacher access
- `requireStudent()` - Student access
- `requireParent()` - Parent access

### 4. Rate Limiter (`middleware/rateLimiter.ts`)
Protect endpoints from abuse:
- `createRateLimiter()` - Create custom rate limiter
- `loginRateLimiter` - 5 attempts per 15 minutes
- `signupRateLimiter` - 3 attempts per 30 minutes
- `passwordResetRateLimiter` - 3 attempts per 1 hour
- `generalRateLimiter` - 100 requests per minute

### 5. Database Connection (`database/connection.ts`)
Knex.js database configuration and connection management.

### 6. Validators (`utils/validators.ts`)
Input validation utilities:
- `validateEmail()` - Email format validation
- `validatePassword()` - Password complexity requirements
- `validateUsername()` - Username format and length
- `validateYearGroup()` - Year group values
- `validateRole()` - User role validation

## API Endpoints

### Public Routes (No Authentication)
```
POST   /api/auth/signup          Register new user
POST   /api/auth/login           Authenticate user
POST   /api/auth/refresh         Refresh access token
```

### Protected Routes (Requires Valid JWT)
```
GET    /api/auth/me              Get current user
POST   /api/auth/logout          Logout user
POST   /api/auth/validate        Validate token
POST   /api/auth/change-password Change password
```

## Authentication Flow

### Signup
```
1. User submits signup form with email, username, password, role, etc.
2. Input validation (email format, password strength, etc.)
3. Check if email/username already exists
4. Hash password with bcryptjs
5. Create user record in database
6. Create role-specific profile (student_profiles, teacher_profiles, etc.)
7. Generate JWT access and refresh tokens
8. Return user data and tokens
```

### Login
```
1. User submits email and password
2. Find user by email
3. Compare password with stored hash
4. Update last_login timestamp
5. Generate JWT access and refresh tokens
6. Return user data and tokens
```

### Token Refresh
```
1. User sends refresh token
2. Verify refresh token signature and expiration
3. Check if user still exists and is active
4. Generate new access token and refresh token
5. Return new tokens
```

### Accessing Protected Routes
```
1. Client includes JWT in Authorization header: "Bearer <token>"
2. Middleware extracts and verifies token
3. Extracts userId, email, role from token payload
4. Attaches to Express Request object
5. Request handler can access req.userId, req.userEmail, req.userRole
6. Role-based access control middleware checks permissions
```

## Configuration

### Environment Variables (in .env)
```env
# JWT
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRATION=7d
JWT_REFRESH_SECRET=your_super_secret_refresh_key
JWT_REFRESH_EXPIRATION=30d

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/primart_dev
```

### Token Expiration
- **Access Token**: 7 days (configurable)
- **Refresh Token**: 30 days (configurable)

## Password Requirements
- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one lowercase letter (a-z)
- At least one number (0-9)

## Username Requirements
- Length: 3-20 characters
- Characters: alphanumeric, hyphens (-), underscores (_)

## Role-Based Access Control

### Roles
- `student` - Regular student user
- `teacher` - Teacher with class management
- `parent` - Parent viewing student progress
- `admin` - Administrator with full access

### Authorization Example
```typescript
// Admin-only endpoint
router.get('/admin-data', authenticate, requireAdmin, handler);

// Teacher or admin
router.post('/class', authenticate, requireTeacher, handler);

// Student-only
router.post('/project', authenticate, requireStudent, handler);
```

## Error Handling

### AppError Class
Custom error class for consistent error responses:
```typescript
throw new AppError(statusCode, message);
```

### Error Response Format
```json
{
  "error": "Error message",
  "status": 400
}
```

### Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `429` - Too Many Requests
- `500` - Internal Server Error

## Security Features

### 1. Password Security
- Passwords hashed with bcryptjs (salt rounds: 10)
- Never stored in plain text
- Never returned in API responses

### 2. JWT Security
- Signed with secret key
- Time-limited expiration
- Separate access and refresh tokens
- Verified on every protected request

### 3. Rate Limiting
- Login: 5 attempts per 15 minutes
- Signup: 3 attempts per 30 minutes
- Password change: 3 attempts per 1 hour
- Prevents brute force attacks

### 4. Input Validation
- Email format validation
- Password strength requirements
- Username format validation
- Role validation

### 5. RBAC
- Role-based access control middleware
- Fine-grained permissions
- Unauthorized access logging

## Database Tables Required

### users
```sql
- id (UUID, PRIMARY KEY)
- email (VARCHAR, UNIQUE)
- username (VARCHAR, UNIQUE)
- password_hash (VARCHAR)
- role (ENUM: student, teacher, parent, admin)
- avatar_url (VARCHAR, NULLABLE)
- is_active (BOOLEAN)
- last_login (TIMESTAMP, NULLABLE)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### student_profiles
```sql
- id (UUID, PRIMARY KEY)
- user_id (UUID, FOREIGN KEY)
- year_group (INTEGER: 3, 4, 5, 6)
- school (VARCHAR, NULLABLE)
- xp (INTEGER)
- level (INTEGER)
- streak (INTEGER)
- last_activity (TIMESTAMP, NULLABLE)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### teacher_profiles
```sql
- id (UUID, PRIMARY KEY)
- user_id (UUID, FOREIGN KEY)
- school (VARCHAR, NULLABLE)
- specialization (VARCHAR, NULLABLE)
- verified (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### parent_profiles (optional)
```sql
- id (UUID, PRIMARY KEY)
- user_id (UUID, FOREIGN KEY)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## Usage Examples

### Client-Side Integration

#### Signup
```javascript
const response = await fetch('http://localhost:5000/api/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'student@example.com',
    username: 'myusername',
    password: 'SecurePass123',
    confirmPassword: 'SecurePass123',
    role: 'student',
    yearGroup: 3
  })
});
const { data } = await response.json();
localStorage.setItem('token', data.tokens.token);
localStorage.setItem('refreshToken', data.tokens.refreshToken);
```

#### Login
```javascript
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'student@example.com',
    password: 'SecurePass123'
  })
});
const { data } = await response.json();
localStorage.setItem('token', data.tokens.token);
localStorage.setItem('refreshToken', data.tokens.refreshToken);
```

#### Protected Request
```javascript
const response = await fetch('http://localhost:5000/api/auth/me', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
});
const { data } = await response.json();
console.log(data.user);
```

#### Refresh Token
```javascript
const response = await fetch('http://localhost:5000/api/auth/refresh', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    refreshToken: localStorage.getItem('refreshToken')
  })
});
const { data } = await response.json();
localStorage.setItem('token', data.tokens.token);
localStorage.setItem('refreshToken', data.tokens.refreshToken);
```

## Testing

### Run Tests
```bash
npm run test
npm run test:watch
```

### Test File
`src/tests/authService.test.ts` includes tests for:
- Password hashing and verification
- Token generation and verification
- Token payload validation

## Deployment Considerations

### Production Checklist
- [ ] Change `JWT_SECRET` and `JWT_REFRESH_SECRET` to strong random values
- [ ] Set `NODE_ENV=production`
- [ ] Use HTTPS for all requests
- [ ] Configure CORS properly
- [ ] Implement token blacklist in Redis for logout
- [ ] Use stronger password hashing (increase salt rounds)
- [ ] Monitor rate limiting effectiveness
- [ ] Set up logging and monitoring
- [ ] Implement email verification for new accounts
- [ ] Add two-factor authentication (optional)
- [ ] Regular security audits

## Future Enhancements

1. **Email Verification** - Verify email before account activation
2. **Password Reset** - Allow users to reset forgotten passwords
3. **Two-Factor Authentication** - Add 2FA for additional security
4. **OAuth Integration** - Support Google, GitHub OAuth
5. **Token Blacklist** - Store invalidated tokens in Redis
6. **Refresh Token Rotation** - Rotate refresh tokens on each use
7. **Device Tracking** - Track login devices and locations
8. **Account Lockout** - Lock accounts after failed login attempts
9. **Audit Logging** - Log all auth events for security audits
10. **Session Management** - Manage multiple sessions per user

## Troubleshooting

### Common Issues

**Issue: "JWT_SECRET is not defined"**
- Solution: Ensure `JWT_SECRET` is set in .env file

**Issue: "Invalid token"**
- Solution: Check token expiration, regenerate with refresh endpoint

**Issue: "User not found"**
- Solution: Verify user exists in database, check user ID

**Issue: "Rate limit exceeded"**
- Solution: Wait for rate limit window to reset (visible in response headers)

**Issue: Database connection fails**
- Solution: Verify DATABASE_URL and database is running

## Dependencies

- `jsonwebtoken` - JWT token generation and verification
- `bcryptjs` - Password hashing
- `express` - Web framework
- `knex` - Database query builder
- `pg` - PostgreSQL client
- `joi` - Input validation (already in project)
- `uuid` - Generate unique IDs
- `pino` - Logging

All dependencies are already installed in the project.
