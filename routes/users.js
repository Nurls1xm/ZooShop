const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Профильді алу
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Пайдаланушы табылмады' });
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Профильді жаңарту
router.put('/profile', auth, async (req, res) => {
  try {
    const { first_name, last_name, phone } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.userId,
      { first_name, last_name, phone },
      { new: true }
    ).select('-password');
    
    res.json({
      message: 'Профиль жаңартылды',
      user
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Таңдаулыларға қосу/алу
router.post('/favorites/:productId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const productId = req.params.productId;
    
    const index = user.favorites.indexOf(productId);
    if (index > -1) {
      user.favorites.splice(index, 1);
    } else {
      user.favorites.push(productId);
    }
    
    await user.save();
    res.json({ favorites: user.favorites });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Таңдаулыларды алу
router.get('/favorites', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('favorites');
    res.json(user.favorites);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

module.exports = router;
