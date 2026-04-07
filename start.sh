#!/bin/bash

# ZooShop.kz - Жылдам іске қосу скрипті

echo "🐾 ZooShop.kz іске қосылуда..."
echo ""

# Түстер
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# MongoDB тексеру
echo -n "MongoDB тексерілуде... "
if systemctl is-active --quiet mongod; then
    echo -e "${GREEN}✓ Іске қосылған${NC}"
else
    echo -e "${RED}✗ Іске қосылмаған${NC}"
    echo -e "${YELLOW}MongoDB іске қосылуда...${NC}"
    sudo systemctl start mongod
    sleep 2
    if systemctl is-active --quiet mongod; then
        echo -e "${GREEN}✓ MongoDB іске қосылды${NC}"
    else
        echo -e "${RED}✗ MongoDB іске қосу қатесі${NC}"
        echo "Қолмен іске қосыңыз: sudo systemctl start mongod"
        exit 1
    fi
fi

# Node.js тексеру
echo -n "Node.js тексерілуде... "
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js табылмады${NC}"
    echo "Node.js орнатыңыз: https://nodejs.org/"
    exit 1
fi

# node_modules тексеру
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Тәуелділіктер орнатылуда...${NC}"
    npm install
fi

# .env файлын тексеру
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}.env файлы жасалуда...${NC}"
    cp .env.example .env
    echo -e "${GREEN}✓ .env файлы жасалды${NC}"
fi

# Деректерді тексеру
echo -n "Деректер тексерілуде... "
USERS_COUNT=$(mongo zooshop_kz --quiet --eval "db.users.countDocuments()" 2>/dev/null || echo "0")
if [ "$USERS_COUNT" -eq "0" ]; then
    echo -e "${YELLOW}Деректер жүктелуде...${NC}"
    npm run seed
else
    echo -e "${GREEN}✓ Деректер бар ($USERS_COUNT пайдаланушы)${NC}"
fi

echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}🚀 Сервер іске қосылуда...${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "📱 Сайт: ${YELLOW}http://localhost:3000${NC}"
echo -e "🛑 Тоқтату: ${YELLOW}Ctrl+C${NC}"
echo ""

# Серверді іске қосу
npm run dev
