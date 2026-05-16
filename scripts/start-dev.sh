#!/bin/bash

set -e

echo "🚀 Starting Primart Computer Science Platform..."
echo "================================================"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check if Docker services are running
echo -e "${BLUE}Checking Docker services...${NC}"
if ! docker ps | grep -q primart-postgres; then
    echo -e "${YELLOW}Starting Docker services...${NC}"
    docker-compose up -d
    sleep 5
    echo -e "${GREEN}✓ Docker services started${NC}"
else
    echo -e "${GREEN}✓ Docker services already running${NC}"
fi

# Check database connection
echo -e "${BLUE}Checking database connection...${NC}"
if PGPASSWORD=primart_password psql -h localhost -U primart_user -d primart_dev -c "SELECT 1" > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Database connection successful${NC}"
else
    echo -e "${RED}✗ Failed to connect to database${NC}"
    echo -e "${YELLOW}Run: npm run db:reset${NC}"
    exit 1
fi

# Start development servers
echo -e "${BLUE}Starting development servers...${NC}"
npm run dev
