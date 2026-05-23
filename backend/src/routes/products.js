const router = require('express').Router();
const Product = require('../models/Product');
const verifyToken = require('../middleware/auth');
const requireRole = require('../middleware/roleCheck');

// GET /api/products  — public, supports ?category=&state=&organic=&search=&limit=
router.get('/', async (req, res) => {
  try {
    const { category, state, organic, search, limit } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = category;
    if (state) filter.state = state;
    if (organic === 'true') filter.isOrganic = true;
    if (search) filter.name = { $regex: search, $options: 'i' };

    const products = await Product.find(filter)
      .populate('farmer', 'name state district')
      .sort({ createdAt: -1 })
      .limit(limit ? parseInt(limit) : 100);

    res.json({ products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('farmer', 'name state district phone');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products — farmer only
router.post('/', verifyToken, requireRole('farmer'), async (req, res) => {
  try {
    const { name, nameTa, variety, category, pricePerKg, minOrderKg, availableKg,
            state, district, harvestDate, isFssai, isOrganic, image, description } = req.body;

    const product = await Product.create({
      name, nameTa, variety, category, pricePerKg, minOrderKg, availableKg,
      state: state || req.user.state,
      district: district || req.user.district,
      farmer: req.user._id,
      harvestDate, isFssai, isOrganic, image, description,
    });
    res.status(201).json({ product });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/products/:id — own products only
router.put('/:id', verifyToken, requireRole('farmer'), async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, farmer: req.user._id });
    if (!product) return res.status(404).json({ message: 'Product not found or not yours' });
    Object.assign(product, req.body);
    await product.save();
    res.json({ product });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/products/:id
router.delete('/:id', verifyToken, requireRole('farmer'), async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, farmer: req.user._id },
      { isActive: false }
    );
    if (!product) return res.status(404).json({ message: 'Product not found or not yours' });
    res.json({ message: 'Listing removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
