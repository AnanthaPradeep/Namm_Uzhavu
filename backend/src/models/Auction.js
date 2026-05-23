const mongoose = require('mongoose');

const bidSchema = new mongoose.Schema({
  bidder:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount:   { type: Number, required: true },
  placedAt: { type: Date, default: Date.now },
});

const auctionSchema = new mongoose.Schema({
  product:     { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  startingBid: { type: Number, required: true },
  currentBid:  { type: Number, required: true },
  bids:        [bidSchema],
  endsAt:      { type: Date, required: true },
  isLive:      { type: Boolean, default: true },
  winner:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
}, { timestamps: true });

auctionSchema.virtual('bidders').get(function () {
  const unique = new Set(this.bids.map(b => b.bidder.toString()));
  return unique.size;
});

auctionSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Auction', auctionSchema);
