const router = require('express').Router();
const Order = require('../models/Order');
const RFQ = require('../models/RFQ');
const verifyToken = require('../middleware/auth');
const requireRole = require('../middleware/roleCheck');

const guard = [verifyToken, requireRole('buyer', 'exporter')];

// GET /api/buyer/orders
router.get('/orders', ...guard, async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user._id })
      .populate('product', 'name')
      .populate('farmer', 'name')
      .sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/buyer/rfqs
router.get('/rfqs', ...guard, async (req, res) => {
  try {
    const rfqs = await RFQ.find({ buyer: req.user._id }).sort({ createdAt: -1 });
    res.json({ rfqs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/buyer/stats
router.get('/stats', ...guard, async (req, res) => {
  try {
    const [orders, rfqs] = await Promise.all([
      Order.find({ buyer: req.user._id }),
      RFQ.countDocuments({ buyer: req.user._id }),
    ]);
    const totalSpent = orders.filter(o => o.status !== 'disputed').reduce((s, o) => s + o.total, 0);
    const activeOrders = orders.filter(o => ['pending', 'confirmed', 'shipped'].includes(o.status)).length;
    res.json({ totalSpent, ordersPlaced: orders.length, rfqPosted: rfqs, activeOrders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
