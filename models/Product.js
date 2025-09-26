const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
  },
  category: {
    type: String,
    default: 'General',
  },
  SKU: {
    type: String,
    unique: true,
    sparse: true, // Allows null SKUs
  },
  stockQuantity: {
    type: Number,
    default: 0,
    min: [0, 'Stock quantity cannot be negative'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative'],
  },
  supplier: {
    name: { type: String },
    email: { type: String },
  },
  lastRestock: Date,
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
