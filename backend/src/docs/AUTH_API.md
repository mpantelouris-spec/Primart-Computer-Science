# Authentication API Documentation

## Overview
Complete JWT-based authentication system for Primart backend with role-based access control.

## Base URL
```
http://localhost:5000/api/auth
```

## Authentication Header
For protected endpoints, include JWT token in the Authorization header:
```
Authorization: Bearer <access_token>
```

---

## Public Endpoints

### 1. User Registration (Signup)
**POST** `/signup`

Register a new user with role-specific profile.

**Request Body:**
```json
{
  "email": "student@example.com",
  "username": "student_user",
  "password": "SecurePassword123",
  "confirmPassword": "SecurePassword123",
  "role": "student",
  "yearGroup": 3
}
```

**Parameters:**
- `email` (string, required): Valid email address
- `username` (string, required): 3-20 alphanumeric characters, hyphens, underscores
- `password` (string, required): Min 8 chars, must include uppercase, lowercase, number
- `confirmPassword` (string, required): Must match password
- `role` (string, required): One of: `student`, `teacher`, `parent`, `admin`
- `yearGroup` (number, required for students): 3, 4, 5, or 6
- `school` (string, optional): School name (for teachers/parents)

**Success Response (201):**
```json
{
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "student@example.com",
      "username": "student_user",
      "role": "student",
      "is_active": true,
      "created_at": "2024-05-16T10:00:00.000Z",
      "updated_at": "2024-05-16T10:00:00.000Z"
    },
    "tokens": {
      "token": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    }
  }
}
```

**Error Responses:**
- `400`: Invalid input, missing fields, or validation errors
- `409`: Email or username already registered

---

### 2. User Login
**POST** `/login`

Authenticate user and return access tokens.

**Request Body:**
```json
{
  "email": "student@example.com",
  "password": "SecurePassword123"
}
```

**Parameters:**
- `email` (string, required): User's email
- `password` (string, required): User's password

**Success Response (200):**
```json
{
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "student@example.com",
      "username": "student_user",
      "role": "student",
      "is_active": true,
      "last_login": "2024-05-16T10:05:00.000Z",
      "created_at": "2024-05-16T10:00:00.000Z",
      "updated_at": "2024-05-16T10:05:00.000Z"
    },
    "tokens": {
      "token": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    }
  }
}
```

**Rate Limiting:** 5 attempts per 15 minutes per IP

**Error Responses:**
- `400`: Missing email or password
- `401`: Invalid credentials
- `429`: Rate limit exceeded

---

### 3. Refresh Access Token
**POST** `/refresh`

Get a new access token using refresh token.

**Request Body:**
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Parameters:**
- `refreshToken` (string, required): Valid refresh token from login/signup

**Success Response (200):**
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

**Error Responses:**
- `400`: Refresh token is missing
- `401`: Invalid or expired refresh token

---

## Protected Endpoints

### 4. Get Current User
**GET** `/me`

Get currently authenticated user with role-specific profile data.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Success Response (200):**
```json
{
  "message": "Current user retrieved successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "student@example.com",
      "username": "student_user",
      "role": "student",
      "is_active": true,
      "created_at": "2024-05-16T10:00:00.000Z",
      "updated_at": "2024-05-16T10:00:00.000Z"
    },
    "profile": {
      "id": "uuid",
      "user_id": "uuid",
      "year_group": 3,
      "xp": 150,
      "level": 2,
      "streak": 5,
      "created_at": "2024-05-16T10:00:00.000Z",
      "updated_at": "2024-05-16T10:00:00.000Z"
    }
  }
}
```

**Error Responses:**
- `401`: Missing or invalid token
- `404`: User not found

---

### 5. Validate Token
**POST** `/validate`

Verify if the current access token is valid.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Success Response (200):**
```json
{
  "message": "Token is valid",
  "data": {
    "user": {
      "id": "uuid",
      "email": "student@example.com",
      "username": "student_user",
      "role": "student",
      "is_active": true,
      "created_at": "2024-05-16T10:00:00.000Z",
      "updated_at": "2024-05-16T10:00:00.000Z"
    }
  }
}
```

**Error Responses:**
- `401`: Invalid or expired token
- `404`: User not found

---

### 6. Change Password
**POST** `/change-password`

Change user's password.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "currentPassword": "SecurePassword123",
  "newPassword": "NewSecurePassword456",
  "confirmPassword": "NewSecurePassword456"
}
```

**Parameters:**
- `currentPassword` (string, required): Current password
- `newPassword` (string, required): New password (must meet complexity requirements)
- `confirmPassword` (string, required): Must match newPassword

**Success Response (200):**
```json
{
  "message": "Password changed successfully",
  "data": {}
}
```

**Rate Limiting:** 3 attempts per 1 hour per IP

**Error Responses:**
- `400`: Missing fields or password validation failure
- `401`: Invalid current password
- `429`: Rate limit exceeded

---

### 7. Logout
**POST** `/logout`

Logout user and invalidate session.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Success Response (200):**
```json
{
  "message": "Logout successful",
  "data": {}
}
```

**Error Responses:**
- `401`: Missing or invalid token

---

## Error Response Format

All error responses follow this format:

```json
{
  "error": "Error message",
  "status": 400
}
```

## Common Status Codes

- `200`: Success
- `201`: Created
- `400`: Bad Request (validation error)
- `401`: Unauthorized (missing/invalid token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `409`: Conflict (duplicate email/username)
- `429`: Too Many Requests (rate limited)
- `500`: Internal Server Error

---

## Password Requirements

Passwords must meet the following criteria:
- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one lowercase letter (a-z)
- At least one number (0-9)

## Username Requirements

Usernames must meet the following criteria:
- Length: 3-20 characters
- Characters: alphanumeric, hyphens (-), underscores (_)

## Token Expiration

- **Access Token**: 7 days (configurable via JWT_EXPIRATION)
- **Refresh Token**: 30 days (configurable via JWT_REFRESH_EXPIRATION)

## Environment Variables

```env
JWT_SECRET=your_secret_key
JWT_EXPIRATION=7d
JWT_REFRESH_SECRET=your_refresh_secret_key
JWT_REFRESH_EXPIRATION=30d
```

---

## Example Client-Side Usage

### Signup
```javascript
const response = await fetch('http://localhost:5000/api/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    username: 'myusername',
    password: 'SecurePass123',
    confirmPassword: 'SecurePass123',
    role: 'student',
    yearGroup: 3
  })
});
const data = await response.json();
localStorage.setItem('token', data.data.tokens.token);
localStorage.setItem('refreshToken', data.data.tokens.refreshToken);
```

### Making Authenticated Request
```javascript
const response = await fetch('http://localhost:5000/api/auth/me', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
});
```

### Refreshing Token
```javascript
const response = await fetch('http://localhost:5000/api/auth/refresh', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    refreshToken: localStorage.getItem('refreshToken')
  })
});
const data = await response.json();
localStorage.setItem('token', data.data.tokens.token);
```
