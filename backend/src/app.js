const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const auctionRoutes = require('./routes/auctions');
const orderRoutes = require('./routes/orders');
const rfqRoutes = require('./routes/rfq');
const farmerRoutes = require('./routes/farmer');
const buyerRoutes = require('./routes/buyer');

const app = express();

app.use(cors({
  origin: (origin, cb) => {
    // Allow any localhost origin (5173, 5174, 3000, etc.) and non-browser tools
    if (!origin || /^http:\/\/localhost:\d+$/.test(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auctions', auctionRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/rfq', rfqRoutes);
app.use('/api/farmer', farmerRoutes);
app.use('/api/buyer', buyerRoutes);

app.get('/api/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date() }));

app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

module.exports = app;
