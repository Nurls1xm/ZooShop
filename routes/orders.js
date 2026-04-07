const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth');

// Тапсырыс жасау
router.post('/', auth, async (req, res) => {
  try {
    const { items, deliveryAddress, paymentMethod } = req.body;
    
    let totalAmount = 0;
    items.forEach(item => {
      totalAmount += item.price * item.quantity;
    });
    
    const order = new Order({
      user: req.userId,
      items,
      totalAmount,
      deliveryAddress,
      paymentMethod
    });
    
    await order.save();
    
    res.status(201).json({
      message: 'Тапсырыс сәтті жасалды',
      order
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Пайдаланушының тапсырыстары
router.get('/my', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .populate('items.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Жеке тапсырыс
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product')
      .populate('user', 'first_name last_name email phone');
    
    if (!order) {
      return res.status(404).json({ message: 'Тапсырыс табылмады' });
    }
    
    if (order.user._id.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Рұқсат жоқ' });
    }
    
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

module.exports = router;
