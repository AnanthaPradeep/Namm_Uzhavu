const mongoose = require('mongoose');

const responseSchema = new mongoose.Schema({
  farmer:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  price:     { type: Number, required: true },
  message:   { type: String },
  createdAt: { type: Date, default: Date.now },
});

const rfqSchema = new mongoose.Schema({
  cropName:     { type: String, required: true, trim: true },
  quantity:     { type: Number, required: true, min: 1 },
  maxPrice:     { type: Number, required: true },
  deliveryDate: { type: Date, required: true },
  location:     { type: String, required: true },
  buyer:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  notes:        { type: String },
  responses:    [responseSchema],
}, { timestamps: true });

module.exports = mongoose.model('RFQ', rfqSchema);
