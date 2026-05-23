const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:         { type: String, required: true, trim: true },
  nameTa:       { type: String, trim: true },
  variety:      { type: String, trim: true },
  category:     { type: String, enum: ['grains', 'vegetables', 'fruits', 'spices', 'dairy'], required: true },
  pricePerKg:   { type: Number, required: true, min: 0 },
  minOrderKg:   { type: Number, required: true, min: 1, default: 100 },
  availableKg:  { type: Number, required: true, min: 0 },
  state:        { type: String, required: true },
  district:     { type: String },
  farmer:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  harvestDate:  { type: Date },
  isFssai:      { type: Boolean, default: false },
  isOrganic:    { type: Boolean, default: false },
  isVerified:   { type: Boolean, default: false },
  image:        { type: String, default: '' },
  description:  { type: String, default: '' },
  isActive:     { type: Boolean, default: true },
}, { timestamps: true });

productSchema.index({ category: 1, state: 1, isOrganic: 1, isActive: 1 });

module.exports = mongoose.model('Product', productSchema);
