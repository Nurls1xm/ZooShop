const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Барлық тауарларды алу
router.get('/', async (req, res) => {
  try {
    const { category, brand, minPrice, maxPrice, sort, search } = req.query;
    
    let query = {};
    
    if (category && category !== 'барлығы') {
      query.category = category;
    }
    
    if (brand) {
      query.brand = brand;
    }
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    let sortOption = {};
    if (sort === 'price_asc') sortOption.price = 1;
    else if (sort === 'price_desc') sortOption.price = -1;
    else if (sort === 'name') sortOption.name = 1;
    else sortOption.createdAt = -1;
    
    const products = await Product.find(query).sort(sortOption);
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Жеке тауарды алу
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('reviews.user', 'first_name last_name');
    if (!product) {
      return res.status(404).json({ message: 'Тауар табылмады' });
    }
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Хит тауарлар
router.get('/filter/hits', async (req, res) => {
  try {
    const products = await Product.find({ isHit: true }).limit(8);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Жаңа тауарлар
router.get('/filter/new', async (req, res) => {
  try {
    const products = await Product.find({ isNew: true }).limit(8);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Жеңілдіктер
router.get('/filter/discounts', async (req, res) => {
  try {
    const products = await Product.find({ discount: { $gt: 0 } }).limit(8);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

module.exports = router;
