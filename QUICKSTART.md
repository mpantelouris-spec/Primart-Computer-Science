# Primart - Quick Start Guide

Get Primart running locally in 10 minutes!

## Prerequisites

- Node.js 18+ ([download](https://nodejs.org/))
- Docker & Docker Compose ([install](https://docs.docker.com/get-docker/))
- Git

## Step 1: Clone & Install (2 min)

```bash
cd Primart-Computer-Science

# Install root dependencies
npm install

# Install workspace dependencies
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```

## Step 2: Start Services (1 min)

```bash
# Start Docker containers (PostgreSQL, Redis, pgAdmin)
docker-compose up -d

# Verify services started
docker-compose ps
```

Should see:
- ✅ primart-postgres (running)
- ✅ primart-redis (running)
- ✅ primart-pgadmin (running)

## Step 3: Setup Database (1 min)

```bash
# Copy environment template
cp backend/.env.example backend/.env

# Run database initialization
psql -h localhost -U primart_user -d primart_dev -f database/init.sql

# Load sample lesson data
psql -h localhost -U primart_user -d primart_dev -f database/seeds/01_sample_lessons.sql
```

**Password**: `primart_password`

If `psql` command not found, use pgAdmin instead:
- Go to http://localhost:5050
- Login: `admin@primart.dev` / `admin`
- Create connection to postgres:5432
- Run the SQL files in Query tool

## Step 4: Start Dev Servers (1 min)

```bash
# From root directory, start both frontend and backend
npm run dev
```

Or separately:
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

## Step 5: Access the Platform

Once servers are running:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Database Admin**: http://localhost:5050
- **API Health**: http://localhost:5000/health

## First Steps

### Create a Student Account

1. Go to http://localhost:3000
2. Click "Get Started"
3. Click "Student" or go to http://localhost:3000/signup?role=student
4. Fill in:
   - Email: `student@test.com`
   - Username: `student1`
   - Password: `Test123!@`
   - Confirm Password: `Test123!@`
   - Year Group: `3`
5. Click "Create Account"

### Login & Explore

1. You'll be redirected to `/dashboard`
2. See your stats: XP, Level, Streak, Lessons
3. Click a lesson card to view lesson content
4. Click "Mark Lesson Complete" to earn XP

### Try Different Roles

**Teacher Account**:
```
Email: teacher@test.com
Username: teacher1
Password: Test123!@
School: Test School
```

**Parent Account**:
```
Email: parent@test.com
Username: parent1
Password: Test123!@
```

Go to http://localhost:3000/signup?role=teacher or parent

## Testing

### Test API Endpoints

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@test.com",
    "username":"testuser",
    "password":"Test123!@",
    "role":"student",
    "yearGroup":3
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Test123!@"}'

# Get all lessons
curl http://localhost:5000/api/lessons

# Get lessons for Year 3
curl "http://localhost:5000/api/lessons?yearGroup=3"
```

### Check Database

Using pgAdmin (http://localhost:5050):
1. Login: admin@primart.dev / admin
2. Click Servers → PostgreSQL → Databases → primart_dev
3. Browse tables:
   - `users` - User accounts
   - `student_profiles` - Student data
   - `lessons` - Lesson content
   - `lesson_progress` - Student progress

## Troubleshooting

### "Port already in use"
```bash
# Kill process using port
# macOS/Linux:
lsof -ti:3000 | xargs kill -9  # Frontend
lsof -ti:5000 | xargs kill -9  # Backend

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### "Database connection error"
```bash
# Check Docker containers
docker-compose ps

# View logs
docker-compose logs postgres

# Restart services
docker-compose restart postgres
```

### "Module not found"
```bash
# Reinstall node_modules
rm -rf node_modules frontend/node_modules backend/node_modules
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```

### "JWT_SECRET not defined"
```bash
# Make sure .env file exists in backend directory
cp backend/.env.example backend/.env

# Restart backend server
```

## Next Steps

### Build More Features

1. **Quiz System** - Add quiz endpoints and UI
2. **Projects** - Save and manage student code projects
3. **Teacher Dashboard** - Class management and analytics
4. **Gamification** - XP, badges, leaderboards
5. **Code Editors** - Blockly and Python integration

### Deploy to Production

See [IMPLEMENTATION.md](./IMPLEMENTATION.md) Phase 7 for deployment options:
- Frontend: Vercel
- Backend: AWS EC2 or Heroku
- Database: AWS RDS or Managed PostgreSQL
- Storage: AWS S3

### Contributing

See [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) for:
- Code style guidelines
- Git workflow
- Testing requirements
- Review process

## Architecture Quick Reference

```
Frontend (React/Next.js) → Backend API (Express) → Database (PostgreSQL)
http://localhost:3000      http://localhost:5000    localhost:5432
```

**Frontend Flow**:
1. User logs in → JWT stored in localStorage
2. Frontend sends requests with Bearer token
3. Backend validates JWT, returns data
4. Frontend updates Zustand stores
5. Components render from store state

**API Response Format**:
```json
{
  "message": "Success message",
  "data": { /* response data */ },
  "error": "Error message (if error)"
}
```

## Key Files

| File | Purpose |
|------|---------|
| `backend/src/index.ts` | Express server entry point |
| `backend/src/routes/auth.ts` | Auth endpoints |
| `backend/src/services/authService.ts` | Auth business logic |
| `frontend/app/(auth)/login/page.tsx` | Login page |
| `frontend/app/(student)/dashboard/page.tsx` | Student dashboard |
| `database/init.sql` | Database schema |

## Useful Commands

```bash
# Start everything
npm run dev

# Run backend only
cd backend && npm run dev

# Run frontend only
cd frontend && npm run dev

# Database commands
npm run db:migrate      # Run migrations
npm run db:seed        # Load seed data
npm run db:reset       # Reset and reseed

# Database admin
# Open http://localhost:5050

# Logs
docker-compose logs postgres   # Database logs
docker-compose logs redis      # Cache logs
```

## Getting Help

- 📖 See [README.md](./README.md) for project overview
- 🏗️ See [IMPLEMENTATION.md](./IMPLEMENTATION.md) for full roadmap
- 🤝 See [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) for development guide
- 🆘 See [docs/SUPPORT.md](./docs/SUPPORT.md) for troubleshooting

---

**That's it!** You now have a working Primart platform running locally! 🎉

Start adding features, create lessons, build with your team, and help students learn computer science!
