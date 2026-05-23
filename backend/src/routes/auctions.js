const router = require('express').Router();
const Auction = require('../models/Auction');
const verifyToken = require('../middleware/auth');
const requireRole = require('../middleware/roleCheck');

// GET /api/auctions
router.get('/', async (req, res) => {
  try {
    const auctions = await Auction.find()
      .populate({ path: 'product', populate: { path: 'farmer', select: 'name' } })
      .populate('winner', 'name')
      .sort({ endsAt: 1 });

    // Auto-close expired live auctions
    const now = new Date();
    const updates = auctions
      .filter(a => a.isLive && new Date(a.endsAt) < now)
      .map(a => {
        a.isLive = false;
        if (a.bids.length > 0) {
          const top = a.bids.reduce((m, b) => b.amount > m.amount ? b : m);
          a.winner = top.bidder;
        }
        return a.save();
      });
    await Promise.all(updates);

    res.json({ auctions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auctions/:id/bid
router.post('/:id/bid', verifyToken, requireRole('buyer', 'exporter'), async (req, res) => {
  try {
    const { amount } = req.body;
    const auction = await Auction.findById(req.params.id);
    if (!auction) return res.status(404).json({ message: 'Auction not found' });
    if (!auction.isLive) return res.status(400).json({ message: 'Auction has ended' });
    if (new Date(auction.endsAt) < new Date()) return res.status(400).json({ message: 'Auction has expired' });
    if (amount <= auction.currentBid) {
      return res.status(400).json({ message: `Bid must be greater than current bid ₹${auction.currentBid}` });
    }

    auction.bids.push({ bidder: req.user._id, amount });
    auction.currentBid = amount;
    await auction.save();
    res.json({ auction, message: 'Bid placed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
