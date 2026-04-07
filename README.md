# ZooShop.kz - Pet Shop E-commerce

A fully functional online pet shop for Kazakhstan with complete e-commerce features in Kazakh language.

## 🎯 Features

- ✅ Full Kazakh language interface (UTF-8 support)
- ✅ Product catalog (dogs, cats, birds, fish, rodents)
- ✅ Search and filtering
- ✅ Shopping cart and checkout
- ✅ Favorites list
- ✅ User authentication (register/login)
- ✅ Four roles: customer, manager, veterinarian, admin
- ✅ 1000 pre-seeded users
- ✅ Responsive design (mobile-friendly)
- ✅ Ubuntu/Linux compatible
- ✅ **AI Chat Assistant** (Groq API integration)

## 🛠 Tech Stack

### Backend
- Node.js + Express
- MongoDB (with UTF-8 support)
- JWT authentication
- bcryptjs (password hashing)
- Groq SDK (AI assistant)

### Frontend
- Vanilla JavaScript (SPA)
- CSS3 (responsive design)
- Font Awesome icons

## 📋 Installation Instructions (Ubuntu/Linux)

### 1. Prerequisites

```bash
# Install Node.js (18.x or higher)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

### 2. Project Setup

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file and add your Groq API key
nano .env
# Add: GROQ_API_KEY=your_groq_api_key_here
```

### 3. Seed Database

```bash
# Load users and products
npm run seed
```

### 4. Start Server

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

Server will start at http://localhost:3000

## 📁 Project Structure

```
zooshop-kz/
├── models/              # MongoDB models
│   ├── User.js         # User model
│   ├── Product.js      # Product model
│   └── Order.js        # Order model
├── routes/             # API routes
│   ├── auth.js         # Authentication
│   ├── products.js     # Products
│   ├── orders.js       # Orders
│   └── users.js        # Users
├── middleware/         # Middleware
│   └── auth.js         # JWT verification
├── scripts/            # Scripts
│   └── seed.js         # Database seeding
├── public/             # Frontend files
│   ├── index.html      # Main HTML
│   ├── css/
│   │   └── style.css   # Styles
│   └── js/
│       ├── app.js      # Main logic
│       └── router.js   # Routing
├── server.js           # Express server
├── package.json        # Dependencies
├── .env.example        # Configuration template
└── README.md           # This file
```

## 🔐 Default Users

All users default password: `password123`

Roles:
- `customer` - Regular customer
- `manager` - Manager
- `veterinarian` - Veterinarian
- `admin` - Administrator

## 🌐 API Routes

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/filter/hits` - Get hit products
- `GET /api/products/filter/new` - Get new products
- `GET /api/products/filter/discounts` - Get discounted products

### Orders (authentication required)
- `POST /api/orders` - Create order
- `GET /api/orders/my` - Get my orders
- `GET /api/orders/:id` - Get single order

### User (authentication required)
- `GET /api/users/profile` - Get profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/favorites` - Get favorites
- `POST /api/users/favorites/:productId` - Add/remove favorite

### AI Chat Assistant
- `POST /api/ai-chat/message` - Send message to AI
- `GET /api/ai-chat/history/:sessionId` - Get chat history
- `DELETE /api/ai-chat/history/:sessionId` - Clear chat history
- `POST /api/ai-chat/product-info` - Get AI product recommendations
- `GET /api/ai-chat/quick-answers` - Get quick answers
- `POST /api/ai-chat/feedback` - Send feedback

## 🤖 AI Chat Assistant

The project includes an AI-powered chat assistant using Groq API:

- **Kazakh language support** - Communicates in Kazakh
- **Product recommendations** - Suggests products based on user needs
- **Customer support** - Answers questions about delivery, payment, returns
- **Pet care advice** - Provides tips for pet care
- **Session history** - Maintains conversation context

To use the AI assistant:
1. Get a free API key from [Groq Console](https://console.groq.com)
2. Add it to your `.env` file: `GROQ_API_KEY=your_key_here`
3. The chat widget will appear in the bottom-right corner of the website

## 🔧 UTF-8 Support

The project is built with full UTF-8 support:

- ✅ HTML: `<meta charset="UTF-8">`
- ✅ MongoDB: `collation: { locale: 'kk', strength: 2 }`
- ✅ Express: `express.json({ charset: 'utf-8' })`
- ✅ Files: Saved with UTF-8 encoding

Kazakh characters (ә, ғ, қ, ң, ө, ұ, ү, і) display correctly.

## 🚀 Production Deployment

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start server.js --name zooshop

# Enable auto-start
pm2 startup
pm2 save
```

## 📱 Pages

- `/` - Home page
- `/catalog` - Catalog (with filters)
- `/about` - About us
- `/delivery` - Delivery info
- `/payment` - Payment methods
- `/returns` - Returns policy
- `/contacts` - Contact us

## 🎨 Design Features

- Green color palette (#2c5f2d)
- Minimalist design
- Hover effects
- Responsive grid
- Icons (Font Awesome)

## 🐛 Troubleshooting

### MongoDB not connecting
```bash
sudo systemctl status mongod
sudo systemctl restart mongod
```

### Port already in use
```bash
# Change port in .env file
PORT=3001
```

### Encoding issues
Make sure all files are saved with UTF-8 encoding.

## 📞 Support

If you have questions:
- Email: info@zooshop.kz
- Phone: +7 (777) 123-45-67
- WhatsApp: +7 (777) 123-45-67

## 📄 License

MIT License

---

Made with ❤️ in Kazakhstan
