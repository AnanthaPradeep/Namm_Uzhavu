const router = require('express').Router();
const Product = require('../models/Product');
const Order = require('../models/Order');
const verifyToken = require('../middleware/auth');
const requireRole = require('../middleware/roleCheck');

const guard = [verifyToken, requireRole('farmer')];

// GET /api/farmer/products
router.get('/products', ...guard, async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user._id, isActive: true }).sort({ createdAt: -1 });
    res.json({ products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/farmer/orders
router.get('/orders', ...guard, async (req, res) => {
  try {
    const orders = await Order.find({ farmer: req.user._id })
      .populate('product', 'name')
      .populate('buyer', 'name')
      .sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/farmer/stats
router.get('/stats', ...guard, async (req, res) => {
  try {
    const [orders, listings] = await Promise.all([
      Order.find({ farmer: req.user._id }),
      Product.countDocuments({ farmer: req.user._id, isActive: true }),
    ]);
    const totalEarnings = orders.filter(o => o.status === 'delivered').reduce((s, o) => s + o.total, 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const completedOrders = orders.filter(o => o.status === 'delivered').length;
    res.json({ totalEarnings, pendingOrders, completedOrders, activeListings: listings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
