const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const { auth, requireRole } = require('../middleware/auth');

// Place order
router.post('/', auth, requireRole('client'), async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.quantity < quantity)
      return res.status(400).json({ message: `Only ${product.quantity} units available` });
    product.quantity -= quantity;
    await product.save();
    const order = await Order.create({
      clientId: req.user.id,
      productId,
      quantity,
      price: product.price
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get client's orders
router.get('/my', auth, requireRole('client'), async (req, res) => {
  try {
    const orders = await Order.find({ clientId: req.user.id })
      .populate('productId');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete client's order
router.delete('/:id', auth, requireRole('client'), async (req, res) => {
  try {
    await Order.findOneAndDelete({ _id: req.params.id, clientId: req.user.id });
    res.json({ message: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get orders for owner's products
router.get('/owner', auth, requireRole('owner'), async (req, res) => {
  try {
    const products = await Product.find({ ownerId: req.user.id }).select('_id');
    const productIds = products.map(p => p._id);
    const orders = await Order.find({ productId: { $in: productIds } })
      .populate('clientId', 'name email')
      .populate('productId', 'name price imageUrl');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
