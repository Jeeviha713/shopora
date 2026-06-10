const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { auth, requireRole } = require('../middleware/auth');

router.use(auth, requireRole('admin'));

router.get('/users', async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: 'admin' } }).select('-password');
    res.json(users);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/products', async (req, res) => {
  try {
    const products = await Product.find().populate('ownerId', 'name email');
    res.json(products);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('clientId', 'name email')
      .populate('productId', 'name price imageUrl');
    res.json(orders);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/carts', async (req, res) => {
  try {
    const carts = await Cart.find()
      .populate('clientId', 'name email')
      .populate('items.productId');
    res.json(carts);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
