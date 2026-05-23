require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const Auction = require('../models/Auction');

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  await Promise.all([User.deleteMany({}), Product.deleteMany({}), Auction.deleteMany({})]);
  console.log('Cleared existing data');

  const hash = await bcrypt.hash('password123', 10);

  // Seed users
  const users = await User.insertMany([
    { name: 'Ramu FPO', email: 'ramu@farm.com', passwordHash: hash, role: 'farmer', state: 'Tamil Nadu', district: 'Thanjavur', phone: '9000000001' },
    { name: 'Muthusamy', email: 'muthu@farm.com', passwordHash: hash, role: 'farmer', state: 'Tamil Nadu', district: 'Salem', phone: '9000000002' },
    { name: 'Konkan Farms', email: 'konkan@farm.com', passwordHash: hash, role: 'farmer', state: 'Maharashtra', district: 'Ratnagiri', phone: '9000000003' },
    { name: 'Punjab Agri Co-op', email: 'punjab@farm.com', passwordHash: hash, role: 'farmer', state: 'Punjab', district: 'Amritsar', phone: '9000000004' },
    { name: 'Lakshmi FPO', email: 'lakshmi@farm.com', passwordHash: hash, role: 'farmer', state: 'Karnataka', district: 'Kolar', phone: '9000000005' },
    { name: 'Erode Dairy FPO', email: 'erode@farm.com', passwordHash: hash, role: 'farmer', state: 'Tamil Nadu', district: 'Erode', phone: '9000000006' },
    { name: 'Nilgiris Buyer', email: 'nilgiris@buyer.com', passwordHash: hash, role: 'buyer', state: 'Tamil Nadu', phone: '9000000007' },
    { name: 'Spice Exports Ltd', email: 'spice@export.com', passwordHash: hash, role: 'exporter', state: 'Kerala', phone: '9000000008' },
  ]);

  const [ramu, muthu, konkan, punjab, lakshmi, erode] = users;

  // Seed products
  const products = await Product.insertMany([
    {
      name: 'Sona Masoori Rice', nameTa: 'சோனா மசூரி அரிசி', variety: 'Sona Masoori',
      category: 'grains', pricePerKg: 42, minOrderKg: 500, availableKg: 5000,
      state: 'Tamil Nadu', district: 'Thanjavur', farmer: ramu._id,
      harvestDate: new Date('2026-04-15'), isFssai: true, isOrganic: false, isVerified: true,
      image: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=400&q=80',
      description: 'Premium quality Sona Masoori rice from Thanjavur delta farms.',
    },
    {
      name: 'Alphonso Mango', nameTa: 'அல்போன்சோ மாம்பழம்', variety: 'Alphonso',
      category: 'fruits', pricePerKg: 180, minOrderKg: 100, availableKg: 2000,
      state: 'Maharashtra', district: 'Ratnagiri', farmer: konkan._id,
      harvestDate: new Date('2026-05-01'), isFssai: true, isOrganic: true, isVerified: true,
      image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80',
      description: 'GI-tagged Alphonso mangoes, exported worldwide. Sweet, rich flavour.',
    },
    {
      name: 'Salem Turmeric', nameTa: 'சேலம் மஞ்சள்', variety: 'Salem Finger',
      category: 'spices', pricePerKg: 95, minOrderKg: 200, availableKg: 3000,
      state: 'Tamil Nadu', district: 'Salem', farmer: muthu._id,
      harvestDate: new Date('2026-03-20'), isFssai: true, isOrganic: true, isVerified: true,
      image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&q=80',
      description: 'High-curcumin GI-tagged Salem turmeric, ideal for export.',
    },
    {
      name: 'Tomato', nameTa: 'தக்காளி', variety: 'Hybrid F1',
      category: 'vegetables', pricePerKg: 25, minOrderKg: 200, availableKg: 8000,
      state: 'Karnataka', district: 'Kolar', farmer: lakshmi._id,
      harvestDate: new Date('2026-05-20'), isFssai: false, isOrganic: false, isVerified: true,
      image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=80',
      description: 'Fresh red tomatoes, grade A quality from Kolar farms.',
    },
    {
      name: 'Basmati Rice', nameTa: 'பாஸ்மதி அரிசி', variety: '1121 Basmati',
      category: 'grains', pricePerKg: 85, minOrderKg: 1000, availableKg: 15000,
      state: 'Punjab', district: 'Amritsar', farmer: punjab._id,
      harvestDate: new Date('2025-10-10'), isFssai: true, isOrganic: false, isVerified: true,
      image: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=400&q=80',
      description: 'Export-quality 1121 Basmati rice. Long grain, aromatic.',
    },
    {
      name: 'Fresh Milk', nameTa: 'பசும் பால்', variety: 'HF Breed',
      category: 'dairy', pricePerKg: 52, minOrderKg: 100, availableKg: 1000,
      state: 'Tamil Nadu', district: 'Erode', farmer: erode._id,
      harvestDate: new Date(), isFssai: true, isOrganic: false, isVerified: true,
      image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80',
      description: 'Fresh A2 milk from grass-fed cows. Daily dispatch.',
    },
  ]);

  // Seed auctions
  await Auction.insertMany([
    {
      product: products[0]._id, startingBid: 38, currentBid: 44,
      bids: [{ bidder: users[6]._id, amount: 44 }],
      endsAt: new Date(Date.now() + 3600000 * 2), isLive: true,
    },
    {
      product: products[1]._id, startingBid: 150, currentBid: 178,
      bids: [{ bidder: users[7]._id, amount: 178 }],
      endsAt: new Date(Date.now() + 3600000 * 5), isLive: true,
    },
    {
      product: products[2]._id, startingBid: 80, currentBid: 95,
      bids: [{ bidder: users[7]._id, amount: 95 }],
      endsAt: new Date(Date.now() - 3600000), isLive: false, winner: users[7]._id,
    },
  ]);

  console.log('Seed complete!');
  console.log('\nDemo accounts (password: password123):');
  console.log('  Farmer:  ramu@farm.com');
  console.log('  Buyer:   nilgiris@buyer.com');
  console.log('  Exporter: spice@export.com');
  await mongoose.disconnect();
}

seed().catch(err => { console.error(err); process.exit(1); });
