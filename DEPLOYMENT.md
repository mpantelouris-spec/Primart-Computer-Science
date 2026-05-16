# Deployment Guide

This guide covers deploying the Primart Computer Science Platform to production.

## Prerequisites

- Docker and Docker Compose installed
- Node.js 18+ and npm 9+
- PostgreSQL 12+ (if not using Docker)
- Redis 6.0+ (if not using Docker)
- A server with at least 2GB RAM, 2 CPU cores

## Environment Setup

### 1. Clone and Setup Repository

```bash
git clone https://github.com/mpantelouris-spec/Primart-Computer-Science.git
cd Primart-Computer-Science
```

### 2. Configure Environment Variables

**Backend:**
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with production values
```

**Frontend:**
```bash
cat > frontend/.env.local << 'EOF'
NEXT_PUBLIC_API_URL=https://api.primart.dev
NEXT_PUBLIC_APP_URL=https://primart.dev
EOF
```

### 3. Build Application

```bash
# Install dependencies
npm install

# Build backend
cd backend && npm run build && cd ..

# Build frontend
cd frontend && npm run build && cd ..
```

## Docker Deployment

### Using Docker Compose

```bash
# Start services
docker-compose up -d

# Verify services
docker-compose ps

# Check logs
docker-compose logs -f
```

### Manual Docker Build

**Backend Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app/backend

COPY backend/package*.json ./
RUN npm ci --only=production

COPY backend/dist ./dist

EXPOSE 5000

CMD ["npm", "start"]
```

**Frontend Dockerfile:**
```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend . .
RUN npm run build

FROM node:18-alpine

WORKDIR /app/frontend

COPY --from=builder /app/frontend/node_modules ./node_modules
COPY --from=builder /app/frontend/.next ./.next
COPY --from=builder /app/frontend/public ./public
COPY --from=builder /app/frontend/package*.json ./

EXPOSE 3000

CMD ["npm", "start"]
```

## Database Migration

```bash
# Run migrations in production
npm run db:migrate

# Seed initial data (optional)
npm run db:seed

# Rollback if needed
npm run db:rollback
```

## Nginx Reverse Proxy Configuration

```nginx
upstream backend {
    server localhost:5000;
}

upstream frontend {
    server localhost:3000;
}

server {
    listen 80;
    server_name primart.dev api.primart.dev;

    # Frontend
    location / {
        proxy_pass http://frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # API
    location /api {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Health check
    location /health {
        proxy_pass http://backend;
        access_log off;
    }
}

server {
    listen 80;
    server_name api.primart.dev;

    location / {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## SSL/TLS Configuration with Let's Encrypt

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d primart.dev -d api.primart.dev

# Update Nginx configuration
# Edit /etc/nginx/sites-available/primart to use SSL

# Restart Nginx
sudo systemctl restart nginx
```

## Monitoring and Health Checks

### Health Check Endpoint

```bash
curl http://localhost:5000/health
# Response: {"status":"ok","timestamp":"2026-05-16T10:00:00Z"}
```

### Docker Health Check

```bash
# View container health
docker ps --format "table {{.Names}}\t{{.Status}}"

# Logs
docker logs primart-postgres
docker logs primart-redis
```

### Systemd Service (Linux)

```ini
[Unit]
Description=Primart Backend Server
After=docker.service
Requires=docker.service

[Service]
Type=simple
Restart=always
RestartSec=10
WorkingDirectory=/opt/primart
ExecStart=/usr/local/bin/docker-compose up
ExecStop=/usr/local/bin/docker-compose down

[Install]
WantedBy=multi-user.target
```

Enable and start:
```bash
sudo systemctl enable primart
sudo systemctl start primart
```

## Performance Optimization

### Environment Variables for Production

```bash
# backend/.env
NODE_ENV=production
LOG_LEVEL=info
JWT_EXPIRATION=24h
JWT_REFRESH_EXPIRATION=7d

# Enable Redis caching
REDIS_URL=redis://localhost:6379
```

### Database Optimization

```sql
-- Create indexes for frequently queried columns
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_lessons_course_id ON lessons(course_id);
CREATE INDEX idx_progress_user_id ON progress(user_id);
```

### CDN Configuration

- Static assets should be served via CDN (CloudFront, Cloudflare)
- Configure caching headers in frontend

## Backup and Recovery

### Database Backup

```bash
# Daily backup script
#!/bin/bash
BACKUP_DIR="/backups/primart"
DATABASE="primart_dev"
USER="primart_user"
PASSWORD="primart_password"
HOST="localhost"

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/primart_$TIMESTAMP.sql"

PGPASSWORD=$PASSWORD pg_dump -h $HOST -U $USER $DATABASE > $BACKUP_FILE

# Compress
gzip $BACKUP_FILE

# Remove backups older than 30 days
find $BACKUP_DIR -name "*.sql.gz" -mtime +30 -delete
```

### Database Restore

```bash
PGPASSWORD=primart_password psql -h localhost -U primart_user primart_dev < backup.sql
```

## Security Checklist

- [ ] Change default JWT secrets
- [ ] Use strong database passwords
- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Set up regular backups
- [ ] Enable database authentication
- [ ] Use environment variables for secrets
- [ ] Enable CORS properly
- [ ] Set up rate limiting
- [ ] Enable request logging
- [ ] Configure CSRF protection
- [ ] Use secure cookies

## Troubleshooting

### Connection Refused

```bash
# Check if services are running
docker ps

# Check port availability
netstat -tuln | grep 5000
```

### Database Connection Error

```bash
# Test connection
PGPASSWORD=primart_password psql -h localhost -U primart_user -d primart_dev -c "SELECT 1"
```

### Memory Issues

```bash
# Check Docker memory usage
docker stats

# Increase Docker memory limit in docker-compose.yml
```

## Support

For issues or questions, contact the development team.
