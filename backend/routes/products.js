const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { auth, requireRole } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Get all products (for clients & admin)
router.get('/', auth, async (req, res) => {
  try {
    const products = await Product.find().populate('ownerId', 'name email');
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get owner's products
router.get('/my', auth, requireRole('owner'), async (req, res) => {
  try {
    const products = await Product.find({ ownerId: req.user.id });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add product
router.post('/', auth, requireRole('owner'), upload.single('image'), async (req, res) => {
  try {
    const { name, quantity, price, description } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';
    const product = await Product.create({
      name, quantity: Number(quantity), price: Number(price),
      description, imageUrl, ownerId: req.user.id
    });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update product
router.put('/:id', auth, requireRole('owner'), upload.single('image'), async (req, res) => {
  try {
    const { name, quantity, price, description } = req.body;
    const update = { name, quantity: Number(quantity), price: Number(price), description };
    if (req.file) update.imageUrl = `/uploads/${req.file.filename}`;
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user.id },
      update, { new: true }
    );
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete product
router.delete('/:id', auth, requireRole('owner'), async (req, res) => {
  try {
    await Product.findOneAndDelete({ _id: req.params.id, ownerId: req.user.id });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
