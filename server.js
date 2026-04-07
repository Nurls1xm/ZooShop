const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ charset: 'utf-8' }));
app.use(express.urlencoded({ extended: true, charset: 'utf-8' }));
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB байланысы (UTF-8 қолдауымен)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/zooshop_kz', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB қосылды'))
.catch(err => console.error('❌ MongoDB қате:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/users'));
app.use('/api/ai-chat', require('./routes/ai-chat'));

// Барлық басқа маршруттар үшін index.html қайтару
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Сервер ${PORT} портында іске қосылды`);
  console.log(`📱 http://localhost:${PORT}`);
});
