const express = require('express');
const router = express.Router();
const Product = require('../models/products');
const auth = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

// Create product (protected)
router.post('/', auth, [
  body('name').notEmpty(),
  body('price').isFloat({ min: 0 })
], async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const product = new Product({ ...req.body, createdBy: req.user.id });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Read all (public)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().populate('createdBy', 'name email');
    res.json(products);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Update
router.put('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json(product);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
