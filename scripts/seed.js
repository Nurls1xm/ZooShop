const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const User = require('../models/User');
const Product = require('../models/Product');

// MongoDB байланысы
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/zooshop_kz', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB қосылды'))
.catch(err => {
  console.error('❌ MongoDB қате:', err);
  process.exit(1);
});

// Пайдаланушыларды жүктеу
async function seedUsers() {
  try {
    const usersData = JSON.parse(
      fs.readFileSync(path.join(__dirname, '..', 'zooshop_users_fixed.json'), 'utf8')
    );
    
    console.log(`📥 ${usersData.length} пайдаланушы табылды`);
    
    // Барлық пайдаланушыларды өшіру
    await User.deleteMany({});
    console.log('🗑️  Ескі деректер өшірілді');
    
    // Жаңа пайдаланушыларды қосу (құпия сөзбен)
    const usersWithPassword = usersData.map(user => ({
      ...user,
      password: 'password123' // Әдепкі құпия сөз
    }));
    
    await User.insertMany(usersWithPassword);
    console.log(`✅ ${usersData.length} пайдаланушы қосылды`);
    
  } catch (error) {
    console.error('❌ Пайдаланушыларды жүктеу қатесі:', error);
  }
}

// Тауарларды жүктеу
async function seedProducts() {
  try {
    const products = [
      // Иттерге арналған
      {
        name: 'Royal Canin ит тағамы',
        description: 'Ересек иттерге арналған сапалы құрғақ тағам',
        price: 15000,
        oldPrice: 18000,
        category: 'ит',
        brand: 'Royal Canin',
        image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500',
        images: [],
        inStock: true,
        stock: 50,
        isHit: true,
        isNew: false,
        discount: 17,
        rating: 4.8
      },
      {
        name: 'Ит ойыншығы',
        description: 'Тістерді тазалауға арналған резеңке ойыншық',
        price: 2500,
        category: 'ит',
        brand: 'PetToys',
        image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500',
        images: [],
        inStock: true,
        stock: 100,
        isHit: false,
        isNew: true,
        discount: 0,
        rating: 4.5
      },
      {
        name: 'Ит қолбауы',
        description: 'Ыңғайлы және берік қолбау',
        price: 3500,
        category: 'ит',
        brand: 'DogGear',
        image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500',
        images: [],
        inStock: true,
        stock: 75,
        isHit: false,
        isNew: false,
        discount: 0,
        rating: 4.3
      },
      
      // Мысықтарға арналған
      {
        name: 'Whiskas мысық тағамы',
        description: 'Ересек мысықтарға арналған дәмді тағам',
        price: 8000,
        oldPrice: 10000,
        category: 'мысық',
        brand: 'Whiskas',
        image: 'https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=500',
        images: [],
        inStock: true,
        stock: 60,
        isHit: true,
        isNew: false,
        discount: 20,
        rating: 4.7
      },
      {
        name: 'Мысық құмы',
        description: 'Иісті жұтатын табиғи құм',
        price: 4500,
        category: 'мысық',
        brand: 'CatLitter',
        image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=500',
        images: [],
        inStock: true,
        stock: 80,
        isHit: false,
        isNew: true,
        discount: 0,
        rating: 4.6
      },
      {
        name: 'Мысық ойыншығы',
        description: 'Интерактивті ойыншық',
        price: 3000,
        category: 'мысық',
        brand: 'CatPlay',
        image: 'https://images.unsplash.com/photo-1591871937573-74dbba515c4c?w=500',
        images: [],
        inStock: true,
        stock: 90,
        isHit: false,
        isNew: false,
        discount: 0,
        rating: 4.4
      },
      
      // Құстарға арналған
      {
        name: 'Құс тағамы',
        description: 'Дәнді құстарға арналған қоспа',
        price: 2000,
        category: 'құс',
        brand: 'BirdFood',
        image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=500',
        images: [],
        inStock: true,
        stock: 40,
        isHit: false,
        isNew: true,
        discount: 0,
        rating: 4.5
      },
      {
        name: 'Құс торы',
        description: 'Кең және ыңғайлы тор',
        price: 25000,
        oldPrice: 30000,
        category: 'құс',
        brand: 'BirdCage',
        image: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=500',
        images: [],
        inStock: true,
        stock: 15,
        isHit: true,
        isNew: false,
        discount: 17,
        rating: 4.8
      },
      
      // Балықтарға арналған
      {
        name: 'Аквариум',
        description: '50 литрлік шыны аквариум',
        price: 35000,
        category: 'балық',
        brand: 'AquaPro',
        image: 'https://images.unsplash.com/photo-1520990269108-4f2d8b1a0f79?w=500',
        images: [],
        inStock: true,
        stock: 20,
        isHit: false,
        isNew: true,
        discount: 0,
        rating: 4.7
      },
      {
        name: 'Балық тағамы',
        description: 'Барлық түрлі балықтарға арналған',
        price: 1500,
        category: 'балық',
        brand: 'FishFood',
        image: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=500',
        images: [],
        inStock: true,
        stock: 100,
        isHit: false,
        isNew: false,
        discount: 0,
        rating: 4.4
      },
      
      // Кеміргіштерге арналған
      {
        name: 'Хомяк торы',
        description: 'Екі қабатты ыңғайлы тор',
        price: 12000,
        category: 'кеміргіш',
        brand: 'HamsterHome',
        image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=500',
        images: [],
        inStock: true,
        stock: 25,
        isHit: false,
        isNew: true,
        discount: 0,
        rating: 4.6
      },
      {
        name: 'Кеміргіш тағамы',
        description: 'Дәнді қоспа',
        price: 1800,
        category: 'кеміргіш',
        brand: 'RodentFood',
        image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=500',
        images: [],
        inStock: true,
        stock: 70,
        isHit: false,
        isNew: false,
        discount: 0,
        rating: 4.3
      }
    ];
    
    // Барлық тауарларды өшіру
    await Product.deleteMany({});
    console.log('🗑️  Ескі тауарлар өшірілді');
    
    // Жаңа тауарларды қосу
    await Product.insertMany(products);
    console.log(`✅ ${products.length} тауар қосылды`);
    
  } catch (error) {
    console.error('❌ Тауарларды жүктеу қатесі:', error);
  }
}

// Барлық деректерді жүктеу
async function seedAll() {
  try {
    console.log('🌱 Деректерді жүктеу басталды...\n');
    
    await seedUsers();
    await seedProducts();
    
    console.log('\n✅ Барлық деректер сәтті жүктелді!');
    console.log('🎉 Енді сіз npm run dev командасын іске қоса аласыз');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Қате:', error);
    process.exit(1);
  }
}

// Скриптті іске қосу
seedAll();
