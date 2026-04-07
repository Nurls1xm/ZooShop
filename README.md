# ZooShop.kz - Зоотауарлар дүкені

Қазақстандағы үй жануарларына арналған тауарлардың толық функционалды онлайн дүкені.

## 🎯 Мүмкіндіктер

- ✅ Толық қазақша интерфейс (UTF-8 қолдауымен)
- ✅ Тауарлар каталогы (иттер, мысықтар, құстар, балықтар, кеміргіштер)
- ✅ Іздеу және фильтрлеу
- ✅ Себет және тапсырыс жасау
- ✅ Таңдаулылар тізімі
- ✅ Пайдаланушы авторизациясы (тіркелу/кіру)
- ✅ Төрт рөль: customer, manager, veterinarian, admin
- ✅ 1000 пайдаланушы деректері
- ✅ Адаптивті дизайн (мобильді құрылғыларға)
- ✅ Ubuntu/Linux үйлесімділігі

## 🛠 Технологиялар

### Backend
- Node.js + Express
- MongoDB (UTF-8 қолдауымен)
- JWT авторизация
- bcryptjs (құпия сөзді хэштеу)

### Frontend
- Vanilla JavaScript (SPA)
- CSS3 (адаптивті дизайн)
- Font Awesome иконкалары

## 📋 Орнату нұсқаулары (Ubuntu/Linux)

### 1. Талаптар

```bash
# Node.js орнату (18.x немесе жоғары)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# MongoDB орнату
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# MongoDB іске қосу
sudo systemctl start mongod
sudo systemctl enable mongod
```

### 2. Жобаны орнату

```bash
# Тәуелділіктерді орнату
npm install

# .env файлын жасау
cp .env.example .env

# .env файлын өңдеу (қажет болса)
nano .env
```

### 3. Деректерді жүктеу

```bash
# Пайдаланушылар мен тауарларды жүктеу
npm run seed
```

### 4. Серверді іске қосу

```bash
# Әзірлеу режимінде (nodemon)
npm run dev

# Өндіріс режимінде
npm start
```

Сервер http://localhost:3000 мекенжайында іске қосылады.

## 📁 Жоба құрылымы

```
zooshop-kz/
├── models/              # MongoDB модельдері
│   ├── User.js         # Пайдаланушы моделі
│   ├── Product.js      # Тауар моделі
│   └── Order.js        # Тапсырыс моделі
├── routes/             # API маршруттары
│   ├── auth.js         # Авторизация
│   ├── products.js     # Тауарлар
│   ├── orders.js       # Тапсырыстар
│   └── users.js        # Пайдаланушылар
├── middleware/         # Middleware
│   └── auth.js         # JWT тексеру
├── scripts/            # Скриптер
│   └── seed.js         # Деректерді жүктеу
├── public/             # Frontend файлдары
│   ├── index.html      # Негізгі HTML
│   ├── css/
│   │   └── style.css   # Стильдер
│   └── js/
│       ├── app.js      # Негізгі логика
│       └── router.js   # Маршруттау
├── server.js           # Express сервер
├── package.json        # Тәуелділіктер
├── .env.example        # Конфигурация үлгісі
└── README.md           # Бұл файл
```

## 🔐 Әдепкі пайдаланушылар

Барлық пайдаланушылардың әдепкі құпия сөзі: `password123`

Рөльдер:
- `customer` - Қарапайым тұтынушы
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

### Тапсырыстар (авторизация қажет)
- `POST /api/orders` - Тапсырыс жасау
- `GET /api/orders/my` - Менің тапсырыстарым
- `GET /api/orders/:id` - Жеке тапсырыс

### Пайдаланушы (авторизация қажет)
- `GET /api/users/profile` - Профильді алу
- `PUT /api/users/profile` - Профильді жаңарту
- `GET /api/users/favorites` - Таңдаулылар
- `POST /api/users/favorites/:productId` - Таңдаулыларға қосу/алу

## 🔧 UTF-8 қолдауы

Жоба толық UTF-8 қолдауымен жасалған:

- ✅ HTML: `<meta charset="UTF-8">`
- ✅ MongoDB: `collation: { locale: 'kk', strength: 2 }`
- ✅ Express: `express.json({ charset: 'utf-8' })`
- ✅ Файлдар: UTF-8 кодтауымен сақталған

Қазақша әріптер (ә, ғ, қ, ң, ө, ұ, ү, і) дұрыс көрсетіледі.

## 🚀 Өндіріске шығару

```bash
# PM2 орнату
npm install -g pm2

# Қосымшаны іске қосу
pm2 start server.js --name zooshop

# Автоматты іске қосу
pm2 startup
pm2 save
```

## 📱 Беттер

- `/` - Басты бет
- `/catalog` - Каталог (фильтрлермен)
- `/about` - Біз туралы
- `/delivery` - Жеткізу
- `/payment` - Төлем
- `/returns` - Қайтару
- `/contacts` - Байланыс

## 🎨 Дизайн ерекшеліктері

- Жасыл түстер палитрасы (#2c5f2d)
- Минималистік дизайн
- Hover эффектілері
- Адаптивті сетка
- Иконкалар (Font Awesome)

## 🐛 Мәселелерді шешу

### MongoDB қосылмайды
```bash
sudo systemctl status mongod
sudo systemctl restart mongod
```

### Порт бос емес
```bash
# .env файлында портты өзгерту
PORT=3001
```

### Кодтау мәселелері
Барлық файлдар UTF-8 форматында сақталғанын тексеріңіз.

## 📞 Қолдау

Сұрақтар туындаса:
- Email: info@zooshop.kz
- Телефон: +7 (777) 123-45-67
- WhatsApp: +7 (777) 123-45-67

## 📄 Лицензия

MIT License

---

Жасалды ❤️ Қазақстанда
