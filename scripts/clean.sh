#!/bin/bash

echo "🧹 Cleaning Primart Computer Science Platform..."
echo "================================================"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${YELLOW}This will remove Docker containers, volumes, and reinstall dependencies.${NC}"
read -p "Are you sure? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${BLUE}Cancelled${NC}"
    exit 1
fi

echo -e "${BLUE}Stopping Docker services...${NC}"
docker-compose down -v
echo -e "${GREEN}✓ Docker services stopped and volumes removed${NC}"

echo -e "${BLUE}Removing node_modules and build artifacts...${NC}"
rm -rf node_modules backend/node_modules frontend/node_modules
rm -rf backend/dist frontend/.next
rm -rf backend/package-lock.json frontend/package-lock.json
echo -e "${GREEN}✓ Build artifacts cleaned${NC}"

echo -e "${BLUE}Reinstalling dependencies...${NC}"
npm install
echo -e "${GREEN}✓ Dependencies installed${NC}"

echo -e "${GREEN}✅ Clean complete!${NC}"
echo -e "${YELLOW}Run: ./scripts/init.sh${NC}"
