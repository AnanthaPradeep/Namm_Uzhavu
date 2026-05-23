const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name:         { type: String, required: true, trim: true },
  email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  role:         { type: String, enum: ['farmer', 'buyer', 'exporter'], required: true },
  phone:        { type: String, trim: true },
  state:        { type: String },
  district:     { type: String },
  gstin:        { type: String },
  aadhaar:      { type: String },
  isVerified:   { type: Boolean, default: false },
}, { timestamps: true });

userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

userSchema.methods.toSafeObject = function () {
  const { _id, name, email, role, phone, state, district, isVerified } = this;
  return { id: _id, name, email, role, phone, state, district, isVerified };
};

module.exports = mongoose.model('User', userSchema);
