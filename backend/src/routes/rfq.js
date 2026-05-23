const router = require('express').Router();
const RFQ = require('../models/RFQ');
const verifyToken = require('../middleware/auth');
const requireRole = require('../middleware/roleCheck');

// GET /api/rfq — public list of recent RFQs
router.get('/', async (req, res) => {
  try {
    const rfqs = await RFQ.find()
      .populate('buyer', 'name')
      .sort({ createdAt: -1 })
      .limit(20);
    res.json({ rfqs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/rfq — buyer only
router.post('/', verifyToken, requireRole('buyer', 'exporter'), async (req, res) => {
  try {
    const { cropName, quantity, maxPrice, deliveryDate, location, notes } = req.body;
    if (!cropName || !quantity || !maxPrice || !deliveryDate || !location) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }
    const rfq = await RFQ.create({
      cropName, quantity, maxPrice, deliveryDate, location, notes,
      buyer: req.user._id,
    });
    await rfq.populate('buyer', 'name');
    res.status(201).json({ rfq });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST /api/rfq/:id/quote — farmer responds to RFQ
router.post('/:id/quote', verifyToken, requireRole('farmer'), async (req, res) => {
  try {
    const { price, message } = req.body;
    const rfq = await RFQ.findById(req.params.id);
    if (!rfq) return res.status(404).json({ message: 'RFQ not found' });
    rfq.responses.push({ farmer: req.user._id, price, message });
    await rfq.save();
    res.json({ rfq });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
