#!/bin/bash

# Connection Test Script for MERN Application
# This script verifies frontend, backend, and MongoDB connections

echo "🔌 MERN Application - Connection Test Script"
echo "=============================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test Frontend
echo -e "${YELLOW}Testing Frontend...${NC}"
if curl -s http://localhost:3004 > /dev/null; then
    echo -e "${GREEN}✓ Frontend is running on http://localhost:3004${NC}"
else
    echo -e "${RED}✗ Frontend is not responding${NC}"
fi
echo ""

# Test Backend Health
echo -e "${YELLOW}Testing Backend Health...${NC}"
HEALTH=$(curl -s http://localhost:5000/api/health)
if echo "$HEALTH" | grep -q "running"; then
    echo -e "${GREEN}✓ Backend is running on http://localhost:5000${NC}"
    echo "  Response: $HEALTH"
else
    echo -e "${RED}✗ Backend health check failed${NC}"
fi
echo ""

# Test Backend Status (with MongoDB info)
echo -e "${YELLOW}Testing Backend Status (Database Connection)...${NC}"
STATUS=$(curl -s http://localhost:5000/api/status)
if echo "$STATUS" | grep -q "connected"; then
    echo -e "${GREEN}✓ Backend connected to MongoDB${NC}"
    echo "  Response:"
    echo "$STATUS" | jq '.' 2>/dev/null || echo "$STATUS"
else
    echo -e "${RED}✗ Backend status check failed${NC}"
    echo "  Response: $STATUS"
fi
echo ""

# Test API Endpoints
echo -e "${YELLOW}Testing API Endpoints...${NC}"
echo "Testing Auth endpoint..."
AUTH_TEST=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test"}')
if echo "$AUTH_TEST" | grep -q "Invalid\|message"; then
    echo -e "${GREEN}✓ Auth endpoint is responding${NC}"
else
    echo -e "${RED}✗ Auth endpoint failed${NC}"
fi
echo ""

# Summary
echo -e "${YELLOW}Connection Summary:${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "Frontend:  ${GREEN}http://localhost:3004${NC}"
echo -e "Backend:   ${GREEN}http://localhost:5000${NC}"
echo -e "Database:  ${GREEN}MongoDB Atlas (Cloud)${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "For visual connection status, visit:"
echo -e "${GREEN}http://localhost:3004/status${NC}"
echo ""
echo "Test credentials:"
echo "  Admin:    admin@example.com / admin123"
echo "  Manager:  manager@example.com / manager123"
echo "  Resident: resident1@example.com / res123"
echo ""
