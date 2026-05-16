# JWT Authentication System Implementation - Primart Backend

## Overview

A complete JWT-based authentication system has been implemented for the Primart backend. This system provides secure user registration, login, token management, and role-based access control.

---

## Architecture & Components

### 1. **Database Layer** (`/backend/src/database/connection.ts`)
- Uses Knex.js for database queries
- PostgreSQL connection management
- Auto-connects on startup with health check

**Database Migrations** (`/backend/database/migrations/`):
- `001_create_users_table.ts` - Users table with authentication fields
- `002_create_student_profiles_table.ts` - Student profile with XP, level, streak
- `003_create_teacher_profiles_table.ts` - Teacher profile with school, specialization
- `004_create_parent_profiles_table.ts` - Parent profile

### 2. **Authentication Service** (`/backend/src/services/authService.ts`)

Core service handling all authentication logic:

#### Password Management
```typescript
// Hash password with bcryptjs (salt rounds: 10)
static async hashPassword(password: string): Promise<string>

// Compare plain password with hash
static async comparePassword(password: string, hash: string): Promise<boolean>
```

#### JWT Token Generation
```typescript
// Generate short-lived access token (7 days)
static generateAccessToken(payload: TokenPayload): string

// Generate long-lived refresh token (30 days)
static generateRefreshToken(payload: TokenPayload): string

// Generate both tokens in one call
static generateTokens(payload: TokenPayload): GeneratedTokens
```

#### Token Verification
```typescript
// Verify and decode JWT (handles expired/invalid tokens)
static verifyToken(token: string, isRefreshToken: boolean = false): TokenPayload
```

#### User Operations
```typescript
// Register new user with role-specific profile
static async signup(
  email: string,
  username: string,
  password: string,
  role: UserRole,
  yearGroupOrSchool?: number | string
): Promise<{ user: User; tokens: GeneratedTokens }>

// Authenticate user and return tokens
static async login(
  email: string,
  password: string
): Promise<{ user: User; tokens: GeneratedTokens }>

// Get new tokens using refresh token
static async refreshToken(refreshToken: string): Promise<GeneratedTokens>

// Get current user with role-specific profile data
static async getCurrentUser(userId: string): Promise<User & { profile?: any }>

// Invalidate user session (optional Redis blacklist)
static async logout(userId: string): Promise<void>

// Change password after verification
static async changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<void>

// Verify user exists and is active
static async validateUser(userId: string): Promise<User>
```

### 3. **Authentication Controller** (`/backend/src/controllers/authController.ts`)

RESTful endpoints for authentication:

#### Public Routes
```typescript
// POST /api/auth/signup - Register new user
static signup(req, res, next)

// POST /api/auth/login - Authenticate and return tokens
static login(req, res, next)

// POST /api/auth/refresh - Get new access token
static refresh(req, res, next)
```

#### Protected Routes
```typescript
// POST /api/auth/logout - Logout user
static logout(req, res, next)

// GET /api/auth/me - Get current user with profile
static getCurrentUser(req, res, next)

// POST /api/auth/validate - Validate token validity
static validate(req, res, next)

// POST /api/auth/change-password - Change password
static changePassword(req, res, next)
```

### 4. **Authentication Middleware** (`/backend/src/middleware/auth.ts`)

#### `authenticate` Middleware
- Extracts JWT from `Authorization: Bearer <token>` header
- Verifies token validity
- Attaches user info to request object
- Returns 401 if missing or invalid

```typescript
export const authenticate = (req: Request, res: Response, next: NextFunction)
```

#### `optionalAuth` Middleware
- Similar to authenticate but doesn't require token
- Useful for endpoints accessible to both auth'd and unauth'd users

```typescript
export const optionalAuth = (req: Request, res: Response, next: NextFunction)
```

#### Role-Based Access Control
```typescript
// Require specific roles
export const authorize = (...roles: UserRole[])

// Admin-only access
export const requireAdmin = (req, res, next)

// Teacher or Admin
export const requireTeacher = (req, res, next)

// Student-only
export const requireStudent = (req, res, next)

// Parent or Admin
export const requireParent = (req, res, next)
```

### 5. **Rate Limiting** (`/backend/src/middleware/rateLimiter.ts`)

In-memory rate limiting (Redis-ready):

```typescript
// Login: 5 attempts per 15 minutes
export const loginRateLimiter

// Signup: 3 attempts per 30 minutes
export const signupRateLimiter

// Password change: 3 attempts per 1 hour
export const passwordResetRateLimiter

// General API: 100 requests per minute
export const generalRateLimiter
```

### 6. **Input Validation** (`/backend/src/utils/validators.ts`)

```typescript
// Email format validation
validateEmail(email: string): boolean

// Password strength (8+ chars, uppercase, lowercase, number)
validatePassword(password: string): { valid: boolean; errors: string[] }

// Username format (3-20 chars, alphanumeric + dash/underscore)
validateUsername(username: string): { valid: boolean; errors: string[] }

// Year group (3, 4, 5, or 6)
validateYearGroup(yearGroup: any): yearGroup is 3 | 4 | 5 | 6

// User role
validateRole(role: any): role is 'student' | 'teacher' | 'parent' | 'admin'
```

### 7. **Error Handling** (`/backend/src/middleware/errorHandler.ts`)

```typescript
// Custom error class
class AppError extends Error {
  constructor(statusCode: number, message: string)
}

// Async error handler wrapper
export const asyncHandler = (fn): MiddlewareFunction

// Global error middleware
export const errorHandler = (err, req, res, next)
```

---

## API Endpoints

### Authentication Routes

#### `POST /api/auth/signup`
Register a new user with role-specific profile.

**Request:**
```json
{
  "email": "student@example.com",
  "username": "john_doe",
  "password": "SecurePass123",
  "confirmPassword": "SecurePass123",
  "role": "student",
  "yearGroup": 5
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "student@example.com",
      "username": "john_doe",
      "role": "student",
      "is_active": true,
      "created_at": "2025-05-16T00:00:00Z"
    },
    "tokens": {
      "token": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    }
  }
}
```

---

#### `POST /api/auth/login`
Authenticate user and receive tokens.

**Request:**
```json
{
  "email": "student@example.com",
  "password": "SecurePass123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "student@example.com",
      "username": "john_doe",
      "role": "student",
      "is_active": true,
      "last_login": "2025-05-16T00:00:00Z"
    },
    "tokens": {
      "token": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    }
  }
}
```

---

#### `POST /api/auth/refresh`
Get a new access token using refresh token.

**Request:**
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response (200):**
```json
{
  "message": "Token refreshed successfully",
  "data": {
    "tokens": {
      "token": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    }
  }
}
```

---

#### `POST /api/auth/logout` (Protected)
Logout user (invalidate session).

**Request:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Logout successful",
  "data": {}
}
```

---

#### `GET /api/auth/me` (Protected)
Get current user with role-specific profile.

**Request:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Current user retrieved successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "student@example.com",
      "username": "john_doe",
      "role": "student",
      "profile": {
        "id": "uuid",
        "user_id": "uuid",
        "year_group": 5,
        "xp": 1250,
        "level": 3,
        "streak": 7
      }
    }
  }
}
```

---

#### `POST /api/auth/validate` (Protected)
Validate if token is still valid.

**Request:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Token is valid",
  "data": {
    "user": { ... }
  }
}
```

---

#### `POST /api/auth/change-password` (Protected)
Change user password.

**Request:**
```json
{
  "currentPassword": "OldPassword123",
  "newPassword": "NewPassword456",
  "confirmPassword": "NewPassword456"
}
```

**Response (200):**
```json
{
  "message": "Password changed successfully",
  "data": {}
}
```

---

## Environment Variables

Add to `.env` (see `.env.example`):

```
# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRATION=7d
JWT_REFRESH_SECRET=your_super_secret_refresh_key
JWT_REFRESH_EXPIRATION=30d

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/primart_dev

# Server
NODE_ENV=development
PORT=5000
```

---

## Types

### User Types (`/backend/src/types/index.ts`)

```typescript
type UserRole = 'student' | 'teacher' | 'parent' | 'admin';

interface User {
  id: string;
  email: string;
  username: string;
  password_hash: string;
  role: UserRole;
  avatar_url?: string;
  is_active: boolean;
  last_login?: Date;
  created_at: Date;
  updated_at: Date;
}

interface StudentProfile {
  id: string;
  user_id: string;
  year_group: 3 | 4 | 5 | 6;
  school?: string;
  xp: number;
  level: number;
  streak: number;
  last_activity?: Date;
  created_at: Date;
  updated_at: Date;
}

interface TeacherProfile {
  id: string;
  user_id: string;
  school?: string;
  specialization?: string;
  verified: boolean;
  created_at: Date;
  updated_at: Date;
}
```

### Auth Types (`/backend/src/types/auth.ts`)

```typescript
interface SignupRequest {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  yearGroup?: 3 | 4 | 5 | 6;
  school?: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface AuthTokens {
  token: string;
  refreshToken: string;
}

interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}
```

---

## Validation Rules

### Password
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number

### Username
- 3-20 characters
- Alphanumeric, hyphens, and underscores only
- Must be unique

### Email
- Valid email format
- Must be unique

### Year Group (Students)
- Must be 3, 4, 5, or 6

### Role
- Must be: `student`, `teacher`, `parent`, or `admin`

---

## Rate Limiting

| Endpoint | Limit | Window |
|----------|-------|--------|
| `/signup` | 3 requests | 30 minutes |
| `/login` | 5 requests | 15 minutes |
| `/change-password` | 3 requests | 1 hour |
| General API | 100 requests | 1 minute |

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('student', 'teacher', 'parent', 'admin') NOT NULL,
  avatar_url VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Student Profiles Table
```sql
CREATE TABLE student_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  year_group ENUM('3', '4', '5', '6') NOT NULL,
  school VARCHAR(255),
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  streak INTEGER DEFAULT 0,
  last_activity TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Teacher Profiles Table
```sql
CREATE TABLE teacher_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  school VARCHAR(255),
  specialization VARCHAR(255),
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Parent Profiles Table
```sql
CREATE TABLE parent_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## Setup & Deployment

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Create .env File
```bash
cp .env.example .env
# Update with your configuration
```

### 3. Run Database Migrations
```bash
npm run db:migrate
```

### 4. Start Development Server
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### 5. Testing Authentication

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "TestPass123",
    "confirmPassword": "TestPass123",
    "role": "student",
    "yearGroup": 5
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

**Protected Endpoint:**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <your_token_here>"
```

---

## Security Features

✅ **Password Hashing**: bcryptjs with 10 salt rounds
✅ **JWT Tokens**: Signed with RS256/HS256 algorithms
✅ **Rate Limiting**: In-memory with configurable windows
✅ **Input Validation**: Email, password, username patterns
✅ **Role-Based Access Control**: Multiple middleware options
✅ **Token Expiration**: Short-lived access tokens (7 days), long-lived refresh tokens (30 days)
✅ **Error Handling**: Consistent error responses with meaningful messages
✅ **SQL Injection Prevention**: Parameterized queries via Knex.js
✅ **CORS Protection**: Configurable origin whitelist

---

## Implementation Checklist

- [x] Create AuthService with JWT generation/verification
- [x] Create AuthController with all endpoints
- [x] Create authentication middleware
- [x] Create role-based access control middleware
- [x] Create rate limiting middleware
- [x] Create input validation utilities
- [x] Create database connection module
- [x] Create database migrations
- [x] Add environment variables to .env.example
- [x] Add TypeScript types
- [x] Implement error handling
- [x] Create unit tests for AuthService

---

## Next Steps

1. **Frontend Integration**: Use the provided tokens to authenticate requests
2. **Redis Integration**: Move rate limiting and token blacklisting to Redis
3. **Email Verification**: Add email confirmation before account activation
4. **Password Reset**: Implement forgot password flow
5. **2FA**: Add two-factor authentication
6. **OAuth Integration**: Add Google/GitHub login
7. **Session Management**: Track active sessions per user
8. **Audit Logging**: Log all authentication events

---

## File Locations

```
backend/
├── src/
│   ├── controllers/
│   │   └── authController.ts          # Auth endpoints
│   ├── services/
│   │   └── authService.ts             # Auth business logic
│   ├── middleware/
│   │   ├── auth.ts                    # JWT & RBAC middleware
│   │   ├── rateLimiter.ts             # Rate limiting
│   │   └── errorHandler.ts            # Error handling
│   ├── routes/
│   │   └── auth.ts                    # Auth routes
│   ├── types/
│   │   ├── index.ts                   # User types
│   │   └── auth.ts                    # Auth types
│   ├── utils/
│   │   ├── validators.ts              # Input validation
│   │   └── logger.ts                  # Logging
│   └── database/
│       └── connection.ts              # DB connection
│
├── database/
│   └── migrations/
│       ├── 001_create_users_table.ts
│       ├── 002_create_student_profiles_table.ts
│       ├── 003_create_teacher_profiles_table.ts
│       └── 004_create_parent_profiles_table.ts
│
├── package.json
├── tsconfig.json
├── .env.example
└── knexfile.js
```

---

## Testing

Run the test suite:
```bash
npm test
npm test:watch
```

Unit tests are located in `/backend/src/tests/authService.test.ts`

---

## Troubleshooting

### JWT_SECRET not defined
- Ensure `.env` file exists with `JWT_SECRET` set

### Database connection failed
- Check database credentials in `.env`
- Ensure PostgreSQL is running
- Check migrations are up to date: `npm run db:migrate`

### Token verification fails
- Ensure token is in format: `Authorization: Bearer <token>`
- Check if token has expired
- Verify JWT secrets haven't changed

### Rate limit exceeded
- Default limits can be modified in `/middleware/rateLimiter.ts`
- Try again after the rate limit window expires

---

## Conclusion

The authentication system is production-ready with comprehensive JWT support, role-based access control, rate limiting, and input validation. All endpoints follow REST conventions and return consistent JSON responses.
