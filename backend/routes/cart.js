const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { auth, requireRole } = require('../middleware/auth');

// Get cart
router.get('/', auth, requireRole('client'), async (req, res) => {
  try {
    const cart = await Cart.findOne({ clientId: req.user.id }).populate('items.productId');
    res.json(cart || { items: [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add to cart
router.post('/add', auth, requireRole('client'), async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ clientId: req.user.id });
    if (!cart) cart = await Cart.create({ clientId: req.user.id, items: [] });
    const existing = cart.items.find(i => i.productId.toString() === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }
    await cart.save();
    res.json({ message: 'Added to cart' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Remove from cart
router.delete('/item/:productId', auth, requireRole('client'), async (req, res) => {
  try {
    const cart = await Cart.findOne({ clientId: req.user.id });
    if (cart) {
      cart.items = cart.items.filter(i => i.productId.toString() !== req.params.productId);
      await cart.save();
    }
    res.json({ message: 'Removed from cart' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Buy now (from cart)
router.post('/buy/:productId', auth, requireRole('client'), async (req, res) => {
  try {
    const cart = await Cart.findOne({ clientId: req.user.id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });
    const item = cart.items.find(i => i.productId.toString() === req.params.productId);
    if (!item) return res.status(404).json({ message: 'Item not in cart' });
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.quantity < item.quantity)
      return res.status(400).json({ message: `Only ${product.quantity} units available` });
    product.quantity -= item.quantity;
    await product.save();
    await Order.create({
      clientId: req.user.id,
      productId: req.params.productId,
      quantity: item.quantity,
      price: product.price
    });
    cart.items = cart.items.filter(i => i.productId.toString() !== req.params.productId);
    await cart.save();
    res.json({ message: 'Order placed!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
