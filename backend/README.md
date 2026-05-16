# Primart Backend API

Node.js Express API for the Primart Computer Science Learning Platform.

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Cache**: Redis
- **Real-time**: Socket.io
- **Authentication**: JWT
- **ORM**: Knex.js (query builder)

## Project Structure

```
backend/
├── src/
│   ├── index.ts              # App entry point
│   ├── controllers/          # Request handlers
│   ├── services/             # Business logic
│   ├── models/               # Data models
│   ├── routes/               # API route definitions
│   ├── middleware/           # Express middleware
│   ├── types/                # TypeScript interfaces
│   ├── utils/                # Helper functions
│   └── config/               # Configuration
├── database/
│   ├── migrations/           # Database migrations
│   ├── seeds/                # Database seeds
│   └── init.sql              # Initial schema
├── tests/                    # Test files
└── knexfile.js              # Knex configuration
```

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 15+
- Redis

### Installation

```bash
npm install

# Copy environment file
cp .env.example .env

# Run database migrations
npm run db:migrate

# (Optional) Seed database
npm run db:seed
```

### Development

```bash
npm run dev
```

Server runs on http://localhost:5000

### Build & Production

```bash
npm run build
npm start
```

## Database

### Migrations

```bash
npm run db:migrate      # Run pending migrations
npm run db:rollback     # Rollback last migration
npm run db:reset        # Reset DB (rollback + migrate + seed)
```

### Schema

See [database/init.sql](../database/init.sql) for full schema.

**Core Tables:**
- `users` - All user accounts
- `student_profiles` - Student-specific data
- `teacher_profiles` - Teacher-specific data
- `lessons` - Curriculum content
- `quizzes` - Assessment system
- `lesson_progress` - Student progress tracking
- `projects` - Student projects/code
- `classes` - Teacher classes
- `badges` - Achievement system

## API Endpoints

### Authentication
```
POST   /api/auth/signup       # Register new user
POST   /api/auth/login        # Login
POST   /api/auth/refresh      # Refresh JWT token
POST   /api/auth/logout       # Logout
GET    /api/auth/me           # Current user info
```

### Lessons
```
GET    /api/lessons           # List lessons (paginated)
GET    /api/lessons/:id       # Get lesson details
GET    /api/lessons/:id/quiz  # Get lesson quiz
POST   /api/lessons/:id/complete
```

### Projects
```
GET    /api/projects          # User's projects
POST   /api/projects          # Create project
GET    /api/projects/:id      # Project details
PUT    /api/projects/:id      # Update project
DELETE /api/projects/:id      # Delete project
POST   /api/projects/:id/share # Share with teacher
```

### Progress
```
GET    /api/progress/lessons  # Lesson progress
GET    /api/progress/xp       # XP and level
GET    /api/progress/achievements # Earned badges
```

## Environment Variables

```env
# Server
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Database
DATABASE_URL=postgresql://...
DB_HOST=localhost
DB_PORT=5432
DB_USER=primart_user
DB_PASSWORD=primart_password
DB_NAME=primart_dev

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRATION=7d
JWT_REFRESH_SECRET=your_refresh_secret
JWT_REFRESH_EXPIRATION=30d

# AWS S3 (optional)
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_S3_BUCKET=primart-uploads

# AI/OpenAI (optional)
OPENAI_API_KEY=
```

## Features to Implement

### Phase 1 - Core
- [ ] User authentication (signup, login, JWT)
- [ ] Student dashboard API
- [ ] Lesson content delivery
- [ ] Quiz system
- [ ] Basic progress tracking
- [ ] Block coding save/load
- [ ] XP and level system

### Phase 2 - Gamification & Teachers
- [ ] Achievement badges
- [ ] Leaderboard
- [ ] Teacher dashboard
- [ ] Class management
- [ ] Student assignment system
- [ ] Teacher analytics

### Phase 3 - Projects & Advanced
- [ ] Project CRUD
- [ ] Version history
- [ ] Code sharing
- [ ] Peer feedback system
- [ ] Parent dashboard API
- [ ] Email notifications

### Phase 4 - AI & Admin
- [ ] AI hint system
- [ ] Content generation
- [ ] Admin dashboard
- [ ] User management
- [ ] Content management

## Testing

```bash
npm test              # Run all tests
npm run test:watch   # Watch mode
```

## Code Quality

```bash
npm run lint         # Run ESLint
npm run type-check   # TypeScript check
npm run format       # Format with Prettier
```

## Deployment

### Environment Setup
1. Set production environment variables
2. Configure database (managed service recommended)
3. Set up Redis (cache)
4. Configure S3 (file storage)
5. Set up email service (SendGrid)

### Steps
1. Build: `npm run build`
2. Migrate: `npm run db:migrate`
3. Start: `npm start`

## Error Handling

All errors follow standard format:
```json
{
  "error": "Error message",
  "status": 400,
  "message": "Detailed message"
}
```

HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not found
- `500` - Server error

## Contributing

See root [CONTRIBUTING.md](../docs/CONTRIBUTING.md)

## Links

- [Frontend](../frontend/README.md)
- [Database Schema](../database/init.sql)
- [Implementation Plan](../IMPLEMENTATION.md)
