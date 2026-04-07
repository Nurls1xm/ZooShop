# 🚀 Орнату нұсқаулары Ubuntu үшін

## Қадам 1: Жүйені жаңарту

```bash
sudo apt update
sudo apt upgrade -y
```

## Қадам 2: Node.js орнату

```bash
# Node.js 18.x орнату
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Тексеру
node --version
npm --version
```

## Қадам 3: MongoDB орнату

```bash
# MongoDB GPG кілтін импорттау
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# MongoDB репозиторийін қосу
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Жаңарту және орнату
sudo apt-get update
sudo apt-get install -y mongodb-org

# MongoDB іске қосу
sudo systemctl start mongod
sudo systemctl enable mongod

# Статусты тексеру
sudo systemctl status mongod
```

## Қадам 4: Жобаны орнату

```bash
# Жоба қалтасына өту
cd /path/to/zooshop-kz

# Тәуелділіктерді орнату
npm install

# .env файлын жасау
cp .env.example .env

# .env файлын өңдеу (қажет болса)
nano .env
```

## Қадам 5: Деректерді жүктеу

```bash
# Пайдаланушылар мен тауарларды жүктеу
npm run seed
```

Сіз мынаны көруіңіз керек:
```
✅ MongoDB қосылды
📥 1000 пайдаланушы табылды
🗑️  Ескі деректер өшірілді
✅ 1000 пайдаланушы қосылды
🗑️  Ескі тауарлар өшірілді
✅ 12 тауар қосылды

✅ Барлық деректер сәтті жүктелді!
🎉 Енді сіз npm run dev командасын іске қоса аласыз
```

## Қадам 6: Серверді іске қосу

### Әзірлеу режимінде (nodemon):
```bash
npm run dev
```

### Өндіріс режимінде:
```bash
npm start
```

Сервер http://localhost:3000 мекенжайында іске қосылады.

## Қадам 7: Браузерде ашу

```bash
# Егер GUI бар болса
xdg-open http://localhost:3000

# Немесе браузерде қолмен ашыңыз:
# http://localhost:3000
```

## 🔧 Мәселелерді шешу

### MongoDB іске қосылмайды

```bash
# Логтарды қарау
sudo journalctl -u mongod

# Қайта іске қосу
sudo systemctl restart mongod

# Порт тексеру
sudo netstat -tulpn | grep 27017
```

### Порт 3000 бос емес

```bash
# Портты тексеру
sudo lsof -i :3000

# .env файлында портты өзгерту
nano .env
# PORT=3001 деп өзгертіңіз
```

### npm install қатесі

```bash
# npm кэшін тазалау
npm cache clean --force

# node_modules өшіру және қайта орнату
rm -rf node_modules package-lock.json
npm install
```

### Кодтау мәселелері (кракозябры)

Барлық файлдар UTF-8 форматында екенін тексеріңіз:

```bash
# Файл кодтауын тексеру
file -i public/index.html

# Егер UTF-8 болмаса, түрлендіру
iconv -f ISO-8859-1 -t UTF-8 file.txt > file_utf8.txt
```

## 🚀 PM2 арқылы өндіріске шығару

```bash
# PM2 орнату
sudo npm install -g pm2

# Қосымшаны іске қосу
pm2 start server.js --name zooshop

# Автоматты іске қосуды қосу
pm2 startup
pm2 save

# Статусты қарау
pm2 status

# Логтарды қарау
pm2 logs zooshop

# Қайта іске қосу
pm2 restart zooshop

# Тоқтату
pm2 stop zooshop
```

## 🔐 Қауіпсіздік

### Firewall конфигурациясы

```bash
# UFW қосу
sudo ufw enable

# SSH рұқсат ету
sudo ufw allow ssh

# HTTP/HTTPS рұқсат ету
sudo ufw allow 80
sudo ufw allow 443

# Статусты тексеру
sudo ufw status
```

### Nginx reverse proxy (қосымша)

```bash
# Nginx орнату
sudo apt install nginx

# Конфигурация жасау
sudo nano /etc/nginx/sites-available/zooshop

# Мазмұн:
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Сілтеме жасау
sudo ln -s /etc/nginx/sites-available/zooshop /etc/nginx/sites-enabled/

# Nginx тексеру және қайта іске қосу
sudo nginx -t
sudo systemctl restart nginx
```

## 📊 Мониторинг

```bash
# PM2 мониторинг
pm2 monit

# Жүйе ресурстары
htop

# MongoDB статусы
mongo --eval "db.serverStatus()"
```

## 🔄 Жаңарту

```bash
# Git арқылы жаңарту
git pull origin main

# Тәуелділіктерді жаңарту
npm install

# PM2 қайта іске қосу
pm2 restart zooshop
```

## 📝 Пайдалы командалар

```bash
# Барлық процестерді көру
ps aux | grep node

# Дискі қолдану
df -h

# Жады қолдану
free -h

# Логтарды қарау
tail -f /var/log/mongodb/mongod.log
pm2 logs zooshop --lines 100
```

## ✅ Тексеру тізімі

- [ ] Node.js орнатылды (v18+)
- [ ] MongoDB орнатылды және іске қосылды
- [ ] npm install орындалды
- [ ] .env файлы жасалды
- [ ] npm run seed орындалды
- [ ] Сервер іске қосылды
- [ ] http://localhost:3000 ашылады
- [ ] Қазақша әріптер дұрыс көрсетіледі
- [ ] Тіркелу/кіру жұмыс істейді
- [ ] Тауарларды себетке қосуға болады

## 🆘 Көмек

Мәселелер туындаса:

1. Логтарды тексеріңіз:
   ```bash
   pm2 logs zooshop
   sudo journalctl -u mongod
   ```

2. Порттарды тексеріңіз:
   ```bash
   sudo netstat -tulpn | grep -E '3000|27017'
   ```

3. Қайта іске қосыңыз:
   ```bash
   pm2 restart zooshop
   sudo systemctl restart mongod
   ```

## 📞 Байланыс

- Email: info@zooshop.kz
- Телефон: +7 (777) 123-45-67
- WhatsApp: +7 (777) 123-45-67

---

Сәттілік! 🎉
