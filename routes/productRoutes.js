const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Sales = require('../models/Sales');
const { predictStockOut } = require('../utils/predict');

// Get all products
router.get('/', async (req,res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add new product
router.post('/', async (req,res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Predict stock-out
router.get('/predict/:id', async (req,res) => {
  try {
    const product = await Product.findById(req.params.id);
    const sales = await Sales.find({ productId: req.params.id });
    const salesHistory = sales.map(s => s.quantitySold);
    const predictedDate = predictStockOut(salesHistory, product.stockQuantity);
    res.json({ product: product.name, predictedDate });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
