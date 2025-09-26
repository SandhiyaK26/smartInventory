const express = require('express');
const router = express.Router();
const Sales = require('../models/Sales');
const Product = require('../models/Product');

// Record a sale
router.post('/', async (req,res) => {
  try {
    const { productId, quantitySold, totalPrice } = req.body;
    const sale = new Sales({ productId, quantitySold, totalPrice });
    await sale.save();

    // Update product stock
    const product = await Product.findById(productId);
    product.stockQuantity -= quantitySold;
    await product.save();

    res.json(sale);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all sales
router.get('/', async (req,res) => {
  try {
    const sales = await Sales.find().populate('productId');
    res.json(sales);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
