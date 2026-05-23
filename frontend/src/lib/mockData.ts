export interface Product {
  id: string;
  _id?: string;
  name: string;
  nameTa: string;
  variety: string;
  category: 'grains' | 'vegetables' | 'fruits' | 'spices' | 'dairy';
  pricePerKg: number;
  minOrderKg: number;
  availableKg: number;
  state: string;
  district: string;
  farmerName: string;
  farmerNameTa: string;
  harvestDate: string;
  isFssai: boolean;
  isOrganic: boolean;
  isVerified: boolean;
  image: string;
  description: string;
}

export interface Auction {
  id: string;
  product: Product;
  startingBid: number;
  currentBid: number;
  bidders: number;
  endsAt: string;
  isLive: boolean;
  winner?: string;
}

export interface Order {
  id: string;
  productName: string;
  quantity: number;
  pricePerKg: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'disputed';
  date: string;
  farmerName?: string;
  buyerName?: string;
}

export interface RFQ {
  id: string;
  cropName: string;
  quantity: number;
  maxPrice: number;
  deliveryDate: string;
  location: string;
  buyerName: string;
  postedAt: string;
  responses: number;
}

export const INDIAN_STATES = [
  'Tamil Nadu', 'Karnataka', 'Maharashtra', 'Punjab', 'Uttar Pradesh',
  'Andhra Pradesh', 'Telangana', 'Kerala', 'Gujarat', 'Rajasthan',
  'Madhya Pradesh', 'West Bengal', 'Bihar', 'Haryana', 'Odisha',
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Sona Masoori Rice',
    nameTa: 'சோனா மசூரி அரிசி',
    variety: 'Sona Masoori',
    category: 'grains',
    pricePerKg: 42,
    minOrderKg: 500,
    availableKg: 5000,
    state: 'Tamil Nadu',
    district: 'Thanjavur',
    farmerName: 'Ramu FPO',
    farmerNameTa: 'ராமு FPO',
    harvestDate: '2026-04-15',
    isFssai: true,
    isOrganic: false,
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=400&q=80',
    description: 'Premium quality Sona Masoori rice from Thanjavur delta farms.',
  },
  {
    id: '2',
    name: 'Alphonso Mango',
    nameTa: 'அல்போன்சோ மாம்பழம்',
    variety: 'Alphonso',
    category: 'fruits',
    pricePerKg: 180,
    minOrderKg: 100,
    availableKg: 2000,
    state: 'Maharashtra',
    district: 'Ratnagiri',
    farmerName: 'Konkan Farms',
    farmerNameTa: 'கோங்கன் பண்ணை',
    harvestDate: '2026-05-01',
    isFssai: true,
    isOrganic: true,
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80',
    description: 'GI-tagged Alphonso mangoes, exported worldwide. Sweet, rich flavour.',
  },
  {
    id: '3',
    name: 'Salem Turmeric',
    nameTa: 'சேலம் மஞ்சள்',
    variety: 'Salem Finger',
    category: 'spices',
    pricePerKg: 95,
    minOrderKg: 200,
    availableKg: 3000,
    state: 'Tamil Nadu',
    district: 'Salem',
    farmerName: 'Muthusamy',
    farmerNameTa: 'முத்துசாமி',
    harvestDate: '2026-03-20',
    isFssai: true,
    isOrganic: true,
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&q=80',
    description: 'High-curcumin GI-tagged Salem turmeric, ideal for export.',
  },
  {
    id: '4',
    name: 'Tomato',
    nameTa: 'தக்காளி',
    variety: 'Hybrid F1',
    category: 'vegetables',
    pricePerKg: 25,
    minOrderKg: 200,
    availableKg: 8000,
    state: 'Karnataka',
    district: 'Kolar',
    farmerName: 'Lakshmi FPO',
    farmerNameTa: 'லட்சுமி FPO',
    harvestDate: '2026-05-20',
    isFssai: false,
    isOrganic: false,
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=80',
    description: 'Fresh red tomatoes, grade A quality from Kolar farms.',
  },
  {
    id: '5',
    name: 'Basmati Rice',
    nameTa: 'பாஸ்மதி அரிசி',
    variety: '1121 Basmati',
    category: 'grains',
    pricePerKg: 85,
    minOrderKg: 1000,
    availableKg: 15000,
    state: 'Punjab',
    district: 'Amritsar',
    farmerName: 'Punjab Agri Co-op',
    farmerNameTa: 'பஞ்சாப் அக்ரி கூட்டுறவு',
    harvestDate: '2025-10-10',
    isFssai: true,
    isOrganic: false,
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=400&q=80',
    description: 'Export-quality 1121 Basmati rice. Long grain, aromatic.',
  },
  {
    id: '6',
    name: 'Fresh Milk',
    nameTa: 'பசும் பால்',
    variety: 'HF Breed',
    category: 'dairy',
    pricePerKg: 52,
    minOrderKg: 100,
    availableKg: 1000,
    state: 'Tamil Nadu',
    district: 'Erode',
    farmerName: 'Erode Dairy FPO',
    farmerNameTa: 'ஈரோடு பால் FPO',
    harvestDate: '2026-05-23',
    isFssai: true,
    isOrganic: false,
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80',
    description: 'Fresh A2 milk from grass-fed cows. Daily dispatch.',
  },
];

export const mockAuctions: Auction[] = [
  {
    id: 'a1',
    product: mockProducts[0],
    startingBid: 38,
    currentBid: 44,
    bidders: 7,
    endsAt: new Date(Date.now() + 3600000 * 2).toISOString(),
    isLive: true,
  },
  {
    id: 'a2',
    product: mockProducts[1],
    startingBid: 150,
    currentBid: 178,
    bidders: 12,
    endsAt: new Date(Date.now() + 3600000 * 5).toISOString(),
    isLive: true,
  },
  {
    id: 'a3',
    product: mockProducts[2],
    startingBid: 80,
    currentBid: 95,
    bidders: 4,
    endsAt: new Date(Date.now() - 3600000).toISOString(),
    isLive: false,
    winner: 'Spice Exports Ltd.',
  },
];

export const mockFarmerOrders: Order[] = [
  { id: 'ORD001', productName: 'Sona Masoori Rice', quantity: 1000, pricePerKg: 44, total: 44000, status: 'delivered', date: '2026-05-10', buyerName: 'Chennai Wholesale Mart' },
  { id: 'ORD002', productName: 'Salem Turmeric', quantity: 300, pricePerKg: 95, total: 28500, status: 'shipped', date: '2026-05-18', buyerName: 'Spice Exports Ltd.' },
  { id: 'ORD003', productName: 'Sona Masoori Rice', quantity: 500, pricePerKg: 42, total: 21000, status: 'confirmed', date: '2026-05-22', buyerName: 'BigBasket' },
];

export const mockBuyerOrders: Order[] = [
  { id: 'ORD011', productName: 'Alphonso Mango', quantity: 200, pricePerKg: 178, total: 35600, status: 'shipped', date: '2026-05-19', farmerName: 'Konkan Farms' },
  { id: 'ORD012', productName: 'Basmati Rice', quantity: 2000, pricePerKg: 85, total: 170000, status: 'confirmed', date: '2026-05-21', farmerName: 'Punjab Agri Co-op' },
  { id: 'ORD013', productName: 'Tomato', quantity: 500, pricePerKg: 25, total: 12500, status: 'pending', date: '2026-05-23', farmerName: 'Lakshmi FPO' },
];

export const mockRFQs: RFQ[] = [
  { id: 'RFQ001', cropName: 'Onion', quantity: 2000, maxPrice: 30, deliveryDate: '2026-06-01', location: 'Chennai', buyerName: 'Nilgiris', postedAt: '2026-05-20', responses: 5 },
  { id: 'RFQ002', cropName: 'Groundnut', quantity: 5000, maxPrice: 70, deliveryDate: '2026-06-15', location: 'Coimbatore', buyerName: 'GN Oil Mills', postedAt: '2026-05-21', responses: 3 },
  { id: 'RFQ003', cropName: 'Chilli', quantity: 1000, maxPrice: 120, deliveryDate: '2026-06-10', location: 'Mumbai', buyerName: 'Everest Spices', postedAt: '2026-05-22', responses: 8 },
];
