const express = require('express');
const router = express.Router();
const { createPurchaseOrder, getPurchaseOrders } = require('../controllers/orderController');

// POST: create purchase order
router.post('/', createPurchaseOrder);

// GET: get all purchase orders
router.get('/', getPurchaseOrders);

module.exports = router;
