const router = require('express').Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const verifyToken = require('../middleware/auth');
const requireRole = require('../middleware/roleCheck');

// POST /api/orders — buyer places order
router.post('/', verifyToken, requireRole('buyer', 'exporter'), async (req, res) => {
  try {
    const { productId, quantity, notes } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (quantity < product.minOrderKg) {
      return res.status(400).json({ message: `Minimum order is ${product.minOrderKg} kg` });
    }
    if (quantity > product.availableKg) {
      return res.status(400).json({ message: `Only ${product.availableKg} kg available` });
    }

    const order = await Order.create({
      product: product._id,
      farmer: product.farmer,
      buyer: req.user._id,
      quantity,
      pricePerKg: product.pricePerKg,
      total: quantity * product.pricePerKg,
      notes,
    });

    product.availableKg -= quantity;
    await product.save();

    await order.populate([
      { path: 'product', select: 'name' },
      { path: 'farmer', select: 'name' },
      { path: 'buyer', select: 'name' },
    ]);
    res.status(201).json({ order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/orders/:id/status
router.put('/:id/status', verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['pending', 'confirmed', 'shipped', 'delivered', 'disputed'];
    if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid status' });

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    const userId = req.user._id.toString();
    const isFarmer = order.farmer.toString() === userId;
    const isBuyer = order.buyer.toString() === userId;
    if (!isFarmer && !isBuyer) return res.status(403).json({ message: 'Not your order' });

    order.status = status;
    if (status === 'delivered') order.escrowReleased = true;
    await order.save();
    res.json({ order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
