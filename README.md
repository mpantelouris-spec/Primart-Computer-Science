# Primart Computer Science Learning Platform

A comprehensive digital learning ecosystem for primary school computer science education (ages 7-12), aligned with UK computing curriculum standards.

## Project Overview

- **Target**: Years 3-6 students (ages 7-12)
- **Content**: 144 lessons (36 per year group), full academic year curriculum
- **Features**: Gamification, AI assistance, real-time progress tracking, role-based dashboards
- **Status**: Initial development phase

## Project Structure

```
.
├── frontend/              # React/Next.js web application
├── backend/               # Node.js Express API server
├── database/              # PostgreSQL schemas and migrations
├── content/               # Curriculum content (lessons, quizzes, resources)
├── docs/                  # Documentation and guides
├── docker-compose.yml     # Local development environment
├── package.json           # Workspace configuration
└── IMPLEMENTATION.md      # Detailed implementation plan
```

## Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Git

### Development Setup

```bash
# Install dependencies
npm install

# Start local development environment
docker-compose up -d

# Install frontend and backend dependencies
cd frontend && npm install && cd ..
cd backend && npm install && cd ..

# Run database migrations
cd backend && npm run db:migrate && cd ..

# Start development servers
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Database: localhost:5432

## Tech Stack

### Frontend
- React 18+ / Next.js 14+
- Tailwind CSS
- Monaco Editor (code editor)
- Blockly (visual block coding)
- Framer Motion (animations)
- Zustand (state management)

### Backend
- Node.js 18+
- Express.js / Fastify
- PostgreSQL
- Redis (caching)
- Socket.io (real-time)
- Firebase Auth / Auth0

### Infrastructure
- Docker & Docker Compose (local dev)
- AWS S3 (file storage)
- Vercel (frontend hosting)
- AWS EC2 / Heroku (backend hosting)

## Development Phases

1. **Phase 1** (Months 1-3): Foundation & Year 3 Term 1
2. **Phase 2** (Months 4-5): Year 3 Complete
3. **Phase 3** (Months 6-9): Year 4 Integration
4. **Phase 4** (Months 10-12): Year 5 Expansion
5. **Phase 5** (Months 13-15): Year 6 & Polish
6. **Phase 6** (Months 16-17): Beta Testing
7. **Phase 7** (Month 18): Public Launch

See [IMPLEMENTATION.md](./IMPLEMENTATION.md) for detailed breakdown.

## Key Features to Build

- [x] Project structure
- [ ] Authentication system (student, teacher, parent, admin)
- [ ] Student dashboard with progress tracking
- [ ] Teacher dashboard with class management
- [ ] Lesson content delivery system
- [ ] Block coding engine (Blockly integration)
- [ ] Quiz and assessment system
- [ ] Gamification (XP, badges, levels, streaks)
- [ ] Project system (save, share, version control)
- [ ] AI teacher assistant
- [ ] Safety & moderation system
- [ ] Parent dashboard
- [ ] Admin dashboard
- [ ] Real-time collaboration
- [ ] Analytics and reporting
- [ ] Content management system (CMS)

## Contributing

See [CONTRIBUTING.md](./docs/CONTRIBUTING.md) for development guidelines.

## License

Proprietary - Primart Computer Science Platform

## Contact

For questions or issues, see [SUPPORT.md](./docs/SUPPORT.md)
