#!/bin/bash

echo "🛑 Stopping Primart Computer Science Platform..."
echo "==============================================="

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${BLUE}Stopping Docker services...${NC}"
docker-compose down
echo -e "${GREEN}✓ Docker services stopped${NC}"

echo -e "${GREEN}✅ Application stopped${NC}"
echo ""
echo -e "${YELLOW}To restart: ./scripts/start-dev.sh${NC}"
