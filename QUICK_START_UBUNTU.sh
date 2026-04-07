#!/bin/bash

# ========================================
# БЫСТРЫЙ ЗАПУСК НА UBUNTU
# ========================================

echo "🚀 Запуск ZooShop.kz на Ubuntu..."
echo ""

# 1. Установка Node.js (если не установлен)
echo "📦 Проверка Node.js..."
if ! command -v node &> /dev/null
then
    echo "Node.js не найден. Устанавливаем..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
else
    echo "✅ Node.js уже установлен: $(node --version)"
fi

# 2. Установка MongoDB (если не установлен)
echo ""
echo "📦 Проверка MongoDB..."
if ! command -v mongod &> /dev/null
then
    echo "MongoDB не найден. Устанавливаем..."
    wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
    echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
    sudo apt-get update
    sudo apt-get install -y mongodb-org
    sudo systemctl start mongod
    sudo systemctl enable mongod
else
    echo "✅ MongoDB уже установлен"
    sudo systemctl start mongod
fi

# 3. Установка зависимостей проекта
echo ""
echo "📦 Установка зависимостей npm..."
npm install

# 4. Создание .env файла
echo ""
echo "📝 Создание .env файла..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ .env файл создан"
else
    echo "✅ .env файл уже существует"
fi

# 5. Загрузка данных в БД
echo ""
echo "📥 Загрузка данных в базу..."
npm run seed

# 6. Запуск сервера
echo ""
echo "🎉 Все готово! Запускаем сервер..."
echo ""
echo "Сервер будет доступен по адресу: http://localhost:3000"
echo ""
npm run dev
