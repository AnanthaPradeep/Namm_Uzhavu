const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  product:       { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  farmer:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  buyer:         { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  quantity:      { type: Number, required: true, min: 1 },
  pricePerKg:    { type: Number, required: true },
  total:         { type: Number, required: true },
  status:        { type: String, enum: ['pending', 'confirmed', 'shipped', 'delivered', 'disputed'], default: 'pending' },
  escrowReleased:{ type: Boolean, default: false },
  notes:         { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
