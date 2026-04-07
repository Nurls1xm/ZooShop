const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');

// Тіркелу
router.post('/register', [
  body('email').isEmail().withMessage('Дұрыс email енгізіңіз'),
  body('password').isLength({ min: 6 }).withMessage('Құпия сөз кемінде 6 таңбадан тұруы керек'),
  body('first_name').notEmpty().withMessage('Атыңызды енгізіңіз'),
  body('last_name').notEmpty().withMessage('Тегіңізді енгізіңіз'),
  body('phone').notEmpty().withMessage('Телефон нөміріңізді енгізіңіз')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, first_name, last_name, phone } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Бұл email тіркелген' });
    }

    const user = new User({
      email,
      password,
      first_name,
      last_name,
      phone,
      role: 'customer'
    });

    await user.save();

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Тіркелу сәтті өтті',
      token,
      user: {
        id: user._id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

// Кіру
router.post('/login', [
  body('email').isEmail().withMessage('Дұрыс email енгізіңіз'),
  body('password').notEmpty().withMessage('Құпия сөзді енгізіңіз')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Email немесе құпия сөз қате' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Email немесе құпия сөз қате' });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Кіру сәтті өтті',
      token,
      user: {
        id: user._id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Сервер қатесі' });
  }
});

module.exports = router;
