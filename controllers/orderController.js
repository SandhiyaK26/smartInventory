const PurchaseOrder = require('../models/PurchaseOrder');
const Product = require('../models/Product');
const { sendEmail } = require('../utils/email');

// Create a new purchase order
exports.createPurchaseOrder = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ message: 'Product and quantity are required' });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const newOrder = new PurchaseOrder({
      productId,
      quantity,
      supplier: product.supplier, // supplier info from product
      orderDate: new Date(),
    });

    await newOrder.save();

    if (product.supplier?.email) {
      sendEmail(
        product.supplier.email,
        'Purchase Order',
        `Please supply ${quantity} units of ${product.name}`
      );
    }

    res.status(201).json(newOrder);
  } catch (err) {
    console.error('Error creating purchase order:', err);
    res.status(500).json({ message: 'Failed to create order' });
  }
};

// Get all purchase orders
exports.getPurchaseOrders = async (req, res) => {
  try {
    const orders = await PurchaseOrder.find().populate('productId');
    res.status(200).json(orders);
  } catch (err) {
    console.error('Error fetching purchase orders:', err);
    res.status(500).json({ message: 'Failed to fetch purchase orders' });
  }
};
