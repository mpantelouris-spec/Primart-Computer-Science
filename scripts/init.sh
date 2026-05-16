#!/bin/bash

set -e

echo "🚀 Primart Computer Science Platform - Initialization Script"
echo "============================================================"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js version
echo -e "${BLUE}Checking Node.js version...${NC}"
node_version=$(node -v)
echo -e "${GREEN}✓ Node.js ${node_version} detected${NC}"

# Check npm version
echo -e "${BLUE}Checking npm version...${NC}"
npm_version=$(npm -v)
echo -e "${GREEN}✓ npm ${npm_version} detected${NC}"

# Check Docker
echo -e "${BLUE}Checking Docker...${NC}"
if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW}⚠ Docker not found. Install Docker to continue.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Docker detected${NC}"

# Check Docker Compose
echo -e "${BLUE}Checking Docker Compose...${NC}"
if ! command -v docker-compose &> /dev/null; then
    echo -e "${YELLOW}⚠ Docker Compose not found. Install Docker Compose to continue.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Docker Compose detected${NC}"

# Install dependencies
echo -e "\n${BLUE}Installing dependencies...${NC}"
npm install
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Create backend env file if it doesn't exist
if [ ! -f backend/.env ]; then
    echo -e "${BLUE}Creating backend/.env...${NC}"
    cp backend/.env.example backend/.env 2>/dev/null || echo "Note: .env.example not found, using defaults"
    echo -e "${GREEN}✓ backend/.env created${NC}"
else
    echo -e "${YELLOW}ℹ backend/.env already exists${NC}"
fi

# Create frontend env file if it doesn't exist
if [ ! -f frontend/.env.local ]; then
    echo -e "${BLUE}Creating frontend/.env.local...${NC}"
    cat > frontend/.env.local << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_APP_URL=http://localhost:3000
EOF
    echo -e "${GREEN}✓ frontend/.env.local created${NC}"
else
    echo -e "${YELLOW}ℹ frontend/.env.local already exists${NC}"
fi

# Start Docker services
echo -e "\n${BLUE}Starting Docker services...${NC}"
docker-compose up -d
echo -e "${GREEN}✓ Docker services started${NC}"

# Wait for services to be ready
echo -e "${BLUE}Waiting for services to be ready...${NC}"
sleep 10

# Run database migrations
echo -e "${BLUE}Running database migrations...${NC}"
npm run db:migrate
echo -e "${GREEN}✓ Migrations complete${NC}"

# Seed database
echo -e "${BLUE}Seeding database...${NC}"
npm run db:seed
echo -e "${GREEN}✓ Database seeded${NC}"

# Build backend
echo -e "${BLUE}Building backend...${NC}"
cd backend && npm run build && cd ..
echo -e "${GREEN}✓ Backend built${NC}"

echo -e "\n${GREEN}============================================================${NC}"
echo -e "${GREEN}✅ Initialization complete!${NC}"
echo -e "${GREEN}============================================================${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo -e "  1. Start the development servers: ${YELLOW}npm run dev${NC}"
echo -e "  2. Backend: ${YELLOW}http://localhost:5000${NC}"
echo -e "  3. Frontend: ${YELLOW}http://localhost:3000${NC}"
echo -e "  4. pgAdmin: ${YELLOW}http://localhost:5050${NC}"
echo -e "  5. Health Check: ${YELLOW}curl http://localhost:5000/health${NC}"
echo ""
