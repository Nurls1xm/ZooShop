# ZooShop.kz - Зоотауарлар дүкені 🐾

Қазақстандағы үй жануарларына арналған тауарлардың толық функционалды онлайн дүкені.

## 🎯 Мүмкіндіктер

- ✅ Толық қазақша интерфейс
- ✅ UTF-8 қолдауы (ә, ғ, қ, ң, ө, ұ, ү, і)
- ✅ Тауарлар каталогы (6 категория)
- ✅ Іздеу және фильтрлеу
- ✅ Себет және тапсырыс жасау
- ✅ Таңдаулылар тізімі
- ✅ Авторизация (4 рөль)
- ✅ 1000 пайдаланушы деректері
- ✅ Адаптивті дизайн
- ✅ Ubuntu үйлесімділігі

## 🛠 Технологиялар

### Backend
- Node.js + Express
- MongoDB (UTF-8)
- JWT авторизация
- bcryptjs

### Frontend
- Vanilla JavaScript (SPA)
- CSS3 (адаптивті)
- Font Awesome

## 📋 Орнату (Ubuntu)

### Жылдам орнату (3 команда):

```bash
cd /жол/к/zooshop-kz
chmod +x QUICK_START_UBUNTU.sh
./QUICK_START_UBUNTU.sh
```

Сервер http://localhost:3000 мекенжайында іске қосылады.

### Қолмен орнату:

```bash
# Node.js орнату
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# MongoDB орнату
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# Жобаны орнату
cd /жол/к/zooshop-kz
npm install
cp .env.example .env
npm run seed
npm run dev
```

## 📁 Құрылым

```
zooshop-kz/
├── models/          # MongoDB модельдері
├── routes/          # API маршруттары
├── middleware/      # Middleware
├── scripts/         # Скриптер
├── public/          # Frontend
│   ├── css/
│   ├── js/
│   └── index.html
├── server.js        # Express сервер
└── package.json     # Тәуелділіктер
```

## 🔐 Тестілік деректер

Барлық пайдаланушылардың құпия сөзі: `password123`

Рөльдер:
- `customer` - Тұтынушы
- `manager` - Менеджер
- `veterinarian` - Ветеринар
- `admin` - Әкімші

## 🌐 API маршруттары

### Авторизация
- `POST /api/auth/register` - Тіркелу
- `POST /api/auth/login` - Кіру

### Тауарлар
- `GET /api/products` - Барлық тауарлар
- `GET /api/products/:id` - Жеке тауар
- `GET /api/products/filter/hits` - Хит тауарлар
- `GET /api/products/filter/new` - Жаңа тауарлар
- `GET /api/products/filter/discounts` - Жеңілдіктер

### Тапсырыстар
- `POST /api/orders` - Тапсырыс жасау
- `GET /api/orders/my` - Менің тапсырыстарым
- `GET /api/orders/:id` - Жеке тапсырыс

### Пайдаланушы
- `GET /api/users/profile` - Профиль
- `PUT /api/users/profile` - Профильді жаңарту
- `GET /api/users/favorites` - Таңдаулылар
- `POST /api/users/favorites/:id` - Таңдаулыларға қосу/алу

## 📱 Беттер

- `/` - Басты бет
- `/catalog` - Каталог
- `/cart` - Себет
- `/checkout` - Тапсырысты рәсімдеу
- `/favorites` - Таңдаулылар
- `/login` - Кіру
- `/register` - Тіркелу
- `/profile` - Профиль
- `/about` - Біз туралы
- `/delivery` - Жеткізу
- `/payment` - Төлем
- `/returns` - Қайтару
- `/contacts` - Байланыс

## 🔧 Пайдалы командалар

```bash
# Әзірлеу режимінде
npm run dev

# Өндіріс режимінде
npm start

# Деректерді жүктеу
npm run seed

# MongoDB статусы
sudo systemctl status mongod

# PM2 арқылы іске қосу
pm2 start server.js --name zooshop
pm2 startup
pm2 save
```

## 🐛 Мәселелерді шешу

### MongoDB қосылмайды
```bash
sudo systemctl restart mongod
```

### Порт бос емес
```bash
# .env файлында портты өзгерту
nano .env
# PORT=3001 деп өзгерт
```

### npm қателері
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

## 📚 Құжаттама

- `README.md` - Негізгі құжаттама (ағылшын)
- `README_KZ.md` - Негізгі құжаттама (қазақша)
- `FEATURES.md` - Мүмкіндіктер тізімі
- `INSTALL_UBUNTU.md` - Толық орнату нұсқаулығы
- `UBUNTU_COMMANDS.txt` - Командалар жинағы
- `START_ON_UBUNTU.txt` - Жылдам шпаргалка
- `QUICK_START_UBUNTU.sh` - Автоматты скрипт
- `TEST_UTF8.md` - Кодтауды тексеру
- `PROJECT_STRUCTURE.txt` - Жоба құрылымы

## ✅ Тексеру тізімі

- [ ] Node.js орнатылды (v18+)
- [ ] MongoDB орнатылды және іске қосылды
- [ ] `npm install` орындалды
- [ ] `.env` файлы жасалды
- [ ] `npm run seed` орындалды
- [ ] Сервер іске қосылды
- [ ] http://localhost:3000 ашылады
- [ ] Қазақша әріптер дұрыс көрсетіледі
- [ ] Тіркелу/кіру жұмыс істейді
- [ ] Тауарларды себетке қосуға болады

## 📞 Байланыс

- **Телефон**: +7 (777) 123-45-67
- **Email**: info@zooshop.kz
- **WhatsApp**: +7 (777) 123-45-67
- **Мекенжай**: Алматы қ., Абай даңғылы 150

## 📄 Лицензия

MIT License

---

Жасалды ❤️ Қазақстанда
