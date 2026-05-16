# Quick Deployment Guide

Get the server running in 5 minutes.

## On Linux/Mac

```bash
# 1. Clone repository
git clone https://github.com/mpantelouris-spec/Primart-Computer-Science.git
cd Primart-Computer-Science

# 2. Make scripts executable
chmod +x scripts/*.sh

# 3. Initialize (downloads dependencies, starts Docker services, runs migrations)
./scripts/init.sh

# 4. Start development servers
./scripts/start-dev.sh
```

## On Windows (PowerShell)

```powershell
# 1. Clone repository
git clone https://github.com/mpantelouris-spec/Primart-Computer-Science.git
cd Primart-Computer-Science

# 2. Check prerequisites
node --version  # Must be >= 18.0.0
npm --version   # Must be >= 9.0.0
docker --version

# 3. Install dependencies
npm install

# 4. Start Docker services
docker-compose up -d

# 5. Wait for services
Start-Sleep -Seconds 10

# 6. Run migrations and seed
npm run db:reset

# 7. Build backend
cd backend && npm run build && cd ..

# 8. Start development servers
npm run dev
```

## Accessing the Application

- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health
- **Frontend**: http://localhost:3000
- **pgAdmin**: http://localhost:5050 (admin@primart.dev / admin)

## Common Commands

```bash
# Start development servers
npm run dev

# Run tests
npm run test

# Lint code
npm run lint

# Format code
npm run format

# Build for production
npm run build

# Reset database
npm run db:reset

# View logs
docker logs primart-postgres
docker logs primart-redis

# Stop services
docker-compose down
```

## Troubleshooting

**Port 5000 already in use:**
```bash
# Use different port
PORT=5001 npm run dev
```

**Database connection error:**
```bash
# Make sure Docker services are running
docker-compose ps

# Restart services
docker-compose restart
```

**Dependencies not installing:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. Read `DEPLOYMENT.md` for production deployment
2. Check `SETUP.md` for detailed configuration
3. Review API documentation in `docs/`

