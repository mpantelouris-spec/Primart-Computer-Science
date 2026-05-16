# Primart Computer Science Platform - Setup Guide

This is a full-stack learning platform for primary school computer science education.

## 📋 Prerequisites

- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **PostgreSQL**: >= 12
- **Redis**: >= 6.0

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

This installs dependencies for both frontend and backend (monorepo workspaces).

### 2. Set Up Environment Variables

The `backend/.env` file has been created with default development settings. Update it if needed:

```bash
cd backend
# Edit .env with your configuration
```

### 3. Set Up Databases

#### Option A: Using Docker (Recommended)

```bash
# Start PostgreSQL
docker run --name primart-postgres \
  -e POSTGRES_USER=primart_user \
  -e POSTGRES_PASSWORD=primart_password \
  -e POSTGRES_DB=primart_dev \
  -p 5432:5432 \
  -d postgres:15

# Start Redis
docker run --name primart-redis \
  -p 6379:6379 \
  -d redis:7
```

#### Option B: Using Existing Services

Make sure PostgreSQL and Redis are running on the configured ports.

### 4. Initialize Database

```bash
npm run db:reset
```

This runs all migrations and seeds the database with initial data.

### 5. Start Development Servers

**Start both frontend and backend:**
```bash
npm run dev
```

**Or start individually:**
```bash
# Backend only
cd backend && npm run dev

# Frontend only
cd frontend && npm run dev
```

### 6. Verify Everything Works

- **Backend health check**: http://localhost:5000/health
  - Should return: `{"status":"ok","timestamp":"..."}`

- **Frontend**: http://localhost:3000
  - Should load the Next.js application

## 📦 Available Commands

### Root Level (Monorepo)

```bash
npm run dev          # Start both frontend and backend in dev mode
npm run build        # Build both frontend and backend
npm run test         # Run tests in both workspaces
npm run lint         # Lint code in both workspaces
npm run format       # Format code with Prettier
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database with initial data
npm run db:reset     # Reset database (rollback + migrate + seed)
```

### Backend

```bash
cd backend

npm run dev          # Start backend with hot reload (ts-node-dev)
npm run build        # Compile TypeScript to JavaScript
npm run start        # Run compiled backend (production)
npm run test         # Run backend tests
npm run lint         # Lint backend code
npm run type-check   # TypeScript type checking
npm run db:migrate   # Run database migrations
npm run db:rollback  # Rollback last migration
npm run db:seed      # Seed database
npm run db:reset     # Full database reset
```

### Frontend

```bash
cd frontend

npm run dev          # Start frontend dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Lint frontend code
npm run test         # Run frontend tests
npm run type-check   # TypeScript type checking
```

## 🏗️ Project Structure

```
.
├── backend/                    # Express.js API server
│   ├── src/
│   │   ├── index.ts           # Main server entry point
│   │   ├── routes/            # API endpoints
│   │   ├── middleware/        # Custom middleware
│   │   ├── utils/             # Utility functions
│   │   ├── models/            # Database models
│   │   └── services/          # Business logic
│   ├── migrations/            # Database migrations
│   ├── seeds/                 # Database seeds
│   └── .env                   # Environment variables
│
├── frontend/                   # Next.js application
│   ├── src/
│   │   ├── pages/             # Next.js pages
│   │   ├── components/        # React components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── services/          # API client services
│   │   └── styles/            # Tailwind CSS styles
│   └── public/                # Static assets
│
├── package.json               # Root package.json (monorepo)
└── SETUP.md                   # This file
```

## 🐛 Troubleshooting

### Backend won't start

**Error: "Cannot find module 'express'"**
```bash
cd backend && npm install
```

**Error: "Connection refused" (PostgreSQL/Redis)**
- Make sure PostgreSQL is running on `localhost:5432`
- Make sure Redis is running on `localhost:6379`
- Check `.env` file for correct credentials

### Database errors

**Error: "database "primart_dev" does not exist"**
```bash
# PostgreSQL needs to create the database first
psql -U primart_user -h localhost -c "CREATE DATABASE primart_dev;"
```

**Then run migrations:**
```bash
npm run db:migrate
```

### Port already in use

**Backend port 5000 in use:**
```bash
# Change PORT in backend/.env or:
PORT=5001 npm run dev
```

**Frontend port 3000 in use:**
```bash
# Change port in frontend/.env or:
cd frontend && npm run dev -- -p 3001
```

## 🔒 Environment Variables Reference

### Server
- `NODE_ENV`: Environment (development/production)
- `PORT`: Backend port (default: 5000)
- `APP_URL`: Backend URL for external requests
- `FRONTEND_URL`: Frontend URL for CORS configuration

### Database
- `DATABASE_URL`: Full PostgreSQL connection string
- `DB_HOST`: PostgreSQL host
- `DB_PORT`: PostgreSQL port
- `DB_USER`: PostgreSQL user
- `DB_PASSWORD`: PostgreSQL password
- `DB_NAME`: Database name

### Cache
- `REDIS_URL`: Redis connection string

### Authentication
- `JWT_SECRET`: Secret key for JWT tokens
- `JWT_EXPIRATION`: Access token expiration time
- `JWT_REFRESH_SECRET`: Secret for refresh tokens
- `JWT_REFRESH_EXPIRATION`: Refresh token expiration time

### Optional Services
- `AWS_ACCESS_KEY_ID`: AWS access key
- `AWS_SECRET_ACCESS_KEY`: AWS secret key
- `AWS_S3_BUCKET`: S3 bucket name
- `AWS_REGION`: AWS region
- `SENDGRID_API_KEY`: SendGrid API key for emails
- `EMAIL_FROM`: Email sender address
- `OPENAI_API_KEY`: OpenAI API key

### Logging
- `LOG_LEVEL`: Log level (debug, info, warn, error)

## 📚 API Endpoints

The backend provides the following API routes:

- `/api/auth` - Authentication (login, register, logout)
- `/api/lessons` - Lessons management
- `/api/projects` - Student projects
- `/api/quizzes` - Quiz system
- `/api/users` - User management
- `/api/progress` - Student progress tracking
- `/api/classes` - Class management
- `/api/gamification` - Gamification features
- `/api/parents` - Parent portal
- `/api/admin` - Admin panel

Health check endpoint:
- `/health` - Server health status

## 🚢 Deployment

### Build for Production

```bash
# Build both frontend and backend
npm run build
```

### Run Production Server

```bash
# Backend
cd backend && npm run start

# Frontend (in separate terminal)
cd frontend && npm run start
```

## 📖 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Redis Documentation](https://redis.io/documentation)

## 🤝 Contributing

Make sure to:
1. Run `npm run lint` before committing
2. Run `npm run format` to format your code
3. Write tests for new features
4. Update documentation as needed

## 📝 License

This project is private and proprietary.
