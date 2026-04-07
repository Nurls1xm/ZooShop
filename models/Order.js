const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true
    }
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  deliveryAddress: {
    city: String,
    street: String,
    building: String,
    apartment: String,
    phone: String
  },
  paymentMethod: {
    type: String,
    enum: ['kaspi', 'cash', 'card'],
    required: true
  },
  status: {
    type: String,
    enum: ['жаңа', 'өңделуде', 'жеткізілуде', 'аяқталды', 'бас тартылды'],
    default: 'жаңа'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'orders',
  collation: { locale: 'kk', strength: 2 }
});

module.exports = mongoose.model('Order', orderSchema);
