import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, Zap, Leaf, TrendingUp, ArrowRight, Package,
  Users, BarChart3, Plus, FileText, IndianRupee, ListChecks,
  CheckCircle, ShoppingCart, Gavel,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../lib/translations';
import { api } from '../lib/api';
import { type Product } from '../lib/mockData';
import ProductCard from '../components/ProductCard';
import StatCard from '../components/StatCard';

// ─── STATUS BADGE ─────────────────────────────────────────────────────────────
const STATUS_COLOR: Record<string, string> = {
  pending: 'bg-yellow-50 text-yellow-700',
  confirmed: 'bg-blue-50 text-blue-700',
  shipped: 'bg-orange-50 text-orange-600',
  delivered: 'bg-green-50 text-green-700',
  disputed: 'bg-red-50 text-red-600',
};

// ─── FARMER HOME ──────────────────────────────────────────────────────────────
function FarmerHome() {
  const { lang, user } = useApp();
  const [stats, setStats] = useState({ totalEarnings: 0, pendingOrders: 0, completedOrders: 0, activeListings: 0 });
  const [orders, setOrders] = useState<any[]>([]);
  const [listings, setListings] = useState<any[]>([]);

  useEffect(() => {
    api.farmerStats().then(s => setStats(s)).catch(() => {});
    api.farmerOrders().then(({ orders: o }) => setOrders(o as any[])).catch(() => {});
    api.farmerProducts().then(({ products: p }) => setListings(p as any[])).catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-green-800 to-green-600 rounded-2xl px-7 py-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-green-300 text-sm mb-1">
            {lang === 'en' ? 'Welcome back,' : 'மீண்டும் வரவேற்கிறோம்,'}
          </p>
          <h1 className="text-2xl font-bold text-white">🌾 {user?.name}</h1>
          <p className="text-green-200 text-sm mt-1">
            {lang === 'en' ? 'Here\'s your farm activity today.' : 'இன்றைய உங்கள் பண்ணை நடவடிக்கை.'}
          </p>
        </div>
        <Link
          to="/farmer/add-listing"
          className="flex items-center gap-2 px-5 py-2.5 bg-white text-green-800 font-semibold rounded-xl hover:bg-green-50 transition-colors text-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          {t(lang, 'addListing')}
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label={t(lang, 'totalEarnings')} value={`₹${stats.totalEarnings.toLocaleString()}`} icon={<IndianRupee className="w-5 h-5" />} color="green" />
        <StatCard label={t(lang, 'activeListings')} value={stats.activeListings} icon={<ListChecks className="w-5 h-5" />} color="blue" />
        <StatCard label={t(lang, 'pendingOrders')} value={stats.pendingOrders} icon={<Package className="w-5 h-5" />} color="orange" />
        <StatCard label={t(lang, 'completedOrders')} value={stats.completedOrders} icon={<CheckCircle className="w-5 h-5" />} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900 text-lg">{t(lang, 'myOrders')}</h2>
            <Link to="/farmer/orders" className="text-sm text-green-700 font-medium">{t(lang, 'viewAll')}</Link>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {orders.length === 0 ? (
              <div className="py-12 text-center text-gray-400 text-sm">
                {lang === 'en' ? 'No orders yet. List your crops to start receiving orders.' : 'இன்னும் ஆர்டர்கள் இல்லை. ஆர்டர்கள் பெற உங்கள் பயிரை பட்டியலிடுங்கள்.'}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-xs text-gray-500">
                      <th className="px-5 py-3 text-left font-medium">{lang === 'en' ? 'Crop' : 'பயிர்'}</th>
                      <th className="px-5 py-3 text-left font-medium">{lang === 'en' ? 'Buyer' : 'வாங்குபவர்'}</th>
                      <th className="px-5 py-3 text-right font-medium">{t(lang, 'orderAmount')}</th>
                      <th className="px-5 py-3 text-center font-medium">{t(lang, 'orderStatus')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {orders.slice(0, 5).map((order: any) => (
                      <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3.5 font-medium text-gray-900">{order.product?.name || order.productName}</td>
                        <td className="px-5 py-3.5 text-gray-500 text-xs">{order.buyer?.name || order.buyerName}</td>
                        <td className="px-5 py-3.5 text-right font-semibold text-gray-900">₹{order.total?.toLocaleString()}</td>
                        <td className="px-5 py-3.5 text-center">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLOR[order.status] || 'bg-gray-50 text-gray-500'}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* My Listings + Quick Actions */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div>
            <h2 className="font-semibold text-gray-900 text-lg mb-4">
              {lang === 'en' ? 'Quick Actions' : 'விரைவு செயல்கள்'}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { to: '/farmer/add-listing', icon: <Plus className="w-5 h-5" />, label: lang === 'en' ? 'Add Crop' : 'பயிர் சேர்', color: 'bg-green-50 text-green-700 hover:bg-green-100' },
                { to: '/catalog', icon: <Package className="w-5 h-5" />, label: lang === 'en' ? 'Catalog' : 'பட்டியல்', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
                { to: '/rfq', icon: <FileText className="w-5 h-5" />, label: lang === 'en' ? 'View RFQs' : 'கோரிக்கைகள்', color: 'bg-orange-50 text-orange-600 hover:bg-orange-100' },
                { to: '/auctions', icon: <Gavel className="w-5 h-5" />, label: lang === 'en' ? 'Auctions' : 'ஏலங்கள்', color: 'bg-purple-50 text-purple-700 hover:bg-purple-100' },
              ].map(a => (
                <Link key={a.to} to={a.to} className={`flex flex-col items-center gap-2 p-4 rounded-xl text-sm font-medium transition-colors ${a.color}`}>
                  {a.icon}
                  {a.label}
                </Link>
              ))}
            </div>
          </div>

          {/* My Listings */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-gray-900">{t(lang, 'myListings')}</h2>
              <Link to="/farmer/listings" className="text-xs text-green-700 font-medium">{t(lang, 'viewAll')}</Link>
            </div>
            <div className="space-y-2">
              {listings.length === 0 ? (
                <Link to="/farmer/add-listing"
                  className="block text-center py-4 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-green-300 hover:text-green-600 transition-colors">
                  + {lang === 'en' ? 'Add your first crop listing' : 'முதல் பயிரை சேர்க்கவும்'}
                </Link>
              ) : (
                listings.slice(0, 3).map((p: any) => (
                  <div key={p._id} className="bg-white rounded-xl border border-gray-100 p-3 flex gap-3 items-center shadow-sm">
                    <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover"
                      onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=100&q=60'; }} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 text-sm truncate">{lang === 'ta' ? p.nameTa : p.name}</p>
                      <p className="text-xs text-gray-400">{p.availableKg?.toLocaleString()} kg</p>
                    </div>
                    <span className="text-sm font-bold text-green-700 shrink-0">₹{p.pricePerKg}/kg</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── BUYER HOME ───────────────────────────────────────────────────────────────
function BuyerHome() {
  const { lang, user } = useApp();
  const [stats, setStats] = useState({ totalSpent: 0, ordersPlaced: 0, rfqPosted: 0, activeOrders: 0 });
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    api.buyerStats().then(s => setStats(s)).catch(() => {});
    api.buyerOrders().then(({ orders: o }) => setOrders(o as any[])).catch(() => {});
    api.getProducts({ limit: '3' }).then(({ products: p }) => setProducts(p as Product[])).catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 rounded-2xl px-7 py-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-blue-300 text-sm mb-1">
            {lang === 'en' ? 'Welcome back,' : 'மீண்டும் வரவேற்கிறோம்,'}
          </p>
          <h1 className="text-2xl font-bold text-white">🏪 {user?.name}</h1>
          <p className="text-blue-200 text-sm mt-1">
            {lang === 'en' ? 'Fresh produce is waiting for you.' : 'புதிய விவசாய பொருட்கள் உங்களுக்காக காத்திருக்கின்றன.'}
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Link to="/catalog"
            className="flex items-center gap-2 px-4 py-2.5 bg-white/20 text-white border border-white/30 font-medium rounded-xl hover:bg-white/30 transition-colors text-sm">
            <Package className="w-4 h-4" />
            {lang === 'en' ? 'Browse' : 'பார்'}
          </Link>
          <Link to="/rfq"
            className="flex items-center gap-2 px-4 py-2.5 bg-white text-blue-800 font-semibold rounded-xl hover:bg-blue-50 transition-colors text-sm">
            <Plus className="w-4 h-4" />
            {lang === 'en' ? 'Post RFQ' : 'கோரிக்கை'}
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label={t(lang, 'totalSpent')} value={`₹${stats.totalSpent.toLocaleString()}`} icon={<IndianRupee className="w-5 h-5" />} color="green" />
        <StatCard label={t(lang, 'ordersPlaced')} value={stats.ordersPlaced} icon={<ShoppingCart className="w-5 h-5" />} color="blue" />
        <StatCard label={t(lang, 'activeOrders')} value={stats.activeOrders} icon={<Package className="w-5 h-5" />} color="orange" />
        <StatCard label={t(lang, 'rfqPosted')} value={stats.rfqPosted} icon={<FileText className="w-5 h-5" />} color="purple" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { to: '/catalog', icon: <Package className="w-5 h-5" />, label: lang === 'en' ? 'Browse Catalog' : 'பட்டியல் பார்', color: 'bg-green-50 text-green-700 hover:bg-green-100' },
          { to: '/auctions', icon: <Gavel className="w-5 h-5" />, label: lang === 'en' ? 'Live Auctions' : 'நேரடி ஏலம்', color: 'bg-red-50 text-red-600 hover:bg-red-100' },
          { to: '/rfq', icon: <FileText className="w-5 h-5" />, label: lang === 'en' ? 'Post RFQ' : 'கோரிக்கை இடு', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
          { to: '/buyer/orders', icon: <ShoppingCart className="w-5 h-5" />, label: lang === 'en' ? 'My Orders' : 'என் ஆர்டர்கள்', color: 'bg-orange-50 text-orange-600 hover:bg-orange-100' },
        ].map(a => (
          <Link key={a.to} to={a.to} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${a.color}`}>
            {a.icon} {a.label}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900 text-lg">{t(lang, 'myOrders')}</h2>
            <Link to="/buyer/orders" className="text-sm text-green-700 font-medium">{t(lang, 'viewAll')}</Link>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {orders.length === 0 ? (
              <div className="py-12 text-center text-sm text-gray-400">
                {lang === 'en' ? 'No orders yet. Browse the catalog to place your first order.' : 'இன்னும் ஆர்டர்கள் இல்லை. முதல் ஆர்டர் வைக்க பட்டியலை பாருங்கள்.'}
                <div className="mt-3">
                  <Link to="/catalog" className="text-green-700 font-medium hover:underline text-sm">{t(lang, 'browseCatalog')} →</Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-xs text-gray-500">
                      <th className="px-5 py-3 text-left font-medium">{lang === 'en' ? 'Crop' : 'பயிர்'}</th>
                      <th className="px-5 py-3 text-left font-medium">{lang === 'en' ? 'Farmer' : 'விவசாயி'}</th>
                      <th className="px-5 py-3 text-right font-medium">{t(lang, 'orderAmount')}</th>
                      <th className="px-5 py-3 text-center font-medium">{t(lang, 'orderStatus')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {orders.slice(0, 5).map((order: any) => (
                      <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3.5 font-medium text-gray-900">{order.product?.name || order.productName}</td>
                        <td className="px-5 py-3.5 text-gray-500 text-xs">{order.farmer?.name || order.farmerName}</td>
                        <td className="px-5 py-3.5 text-right font-semibold text-gray-900">₹{order.total?.toLocaleString()}</td>
                        <td className="px-5 py-3.5 text-center">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLOR[order.status] || 'bg-gray-50 text-gray-500'}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Featured Products */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900 text-lg">
              {lang === 'en' ? 'Fresh Today' : 'இன்றைய பொருட்கள்'}
            </h2>
            <Link to="/catalog" className="text-xs text-green-700 font-medium">{t(lang, 'viewAll')}</Link>
          </div>
          <div className="space-y-3">
            {products.map((p: Product) => (
              <div key={p._id || p.id} className="bg-white rounded-xl border border-gray-100 p-3 flex gap-3 items-center shadow-sm">
                <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover"
                  onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=100&q=60'; }} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm truncate">{lang === 'ta' ? p.nameTa : p.name}</p>
                  <p className="text-xs text-gray-400">{p.state} · {p.availableKg?.toLocaleString()} kg</p>
                </div>
                <span className="text-sm font-bold text-green-700 shrink-0">₹{p.pricePerKg}/kg</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── GUEST HOME (marketing) ───────────────────────────────────────────────────
function GuestHome() {
  const { lang } = useApp();

  const features = [
    { icon: <TrendingUp className="w-6 h-6" />, title: t(lang, 'feature1Title'), desc: t(lang, 'feature1Desc'), color: 'text-green-600 bg-green-50' },
    { icon: <ShieldCheck className="w-6 h-6" />, title: t(lang, 'feature2Title'), desc: t(lang, 'feature2Desc'), color: 'text-blue-600 bg-blue-50' },
    { icon: <Leaf className="w-6 h-6" />, title: t(lang, 'feature3Title'), desc: t(lang, 'feature3Desc'), color: 'text-emerald-600 bg-emerald-50' },
    { icon: <Zap className="w-6 h-6" />, title: t(lang, 'feature4Title'), desc: t(lang, 'feature4Desc'), color: 'text-orange-500 bg-orange-50' },
  ];

  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => {
    api.getProducts({ limit: '3' }).then(({ products: p }) => setProducts(p as Product[])).catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-green-700/60 border border-green-500/40 px-4 py-1.5 rounded-full text-sm mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              {lang === 'en' ? 'ONDC Network Partner · UPI Escrow Payments' : 'ONDC நெட்வொர்க் · UPI Escrow பணம்'}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">{t(lang, 'heroTitle')}</h1>
            <p className="text-lg text-green-100 mb-8">{t(lang, 'heroSubtitle')}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/register" state={{ role: 'farmer' }}
                className="px-6 py-3 bg-white text-green-800 font-semibold rounded-xl hover:bg-green-50 transition-colors flex items-center gap-2">
                🌾 {t(lang, 'heroFarmerBtn')} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/register" state={{ role: 'buyer' }}
                className="px-6 py-3 bg-green-600 text-white font-semibold rounded-xl border border-green-500 hover:bg-green-500 transition-colors flex items-center gap-2">
                🏪 {t(lang, 'heroBuyerBtn')} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6 mt-14 max-w-lg">
            {[
              { val: t(lang, 'heroStat1'), label: t(lang, 'heroStat1Label') },
              { val: t(lang, 'heroStat2'), label: t(lang, 'heroStat2Label') },
              { val: t(lang, 'heroStat3'), label: t(lang, 'heroStat3Label') },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-white">{s.val}</div>
                <div className="text-xs text-green-300 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
            {lang === 'en' ? 'How It Works' : 'எப்படி வேலை செய்கிறது'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Users className="w-6 h-6" />, step: '1', title: lang === 'en' ? 'Register & KYC' : 'பதிவு & KYC', desc: lang === 'en' ? 'Farmers register with Aadhaar. Buyers register with GSTIN. Free for FPOs.' : 'விவசாயிகள் ஆதாரோடு பதிவு. வாங்குபவர்கள் GSTIN-உடன்.' },
              { icon: <Package className="w-6 h-6" />, step: '2', title: lang === 'en' ? 'List or Browse' : 'பட்டியலிடு அல்லது பார்', desc: lang === 'en' ? 'Farmers list crops with photos. Buyers browse catalog or post RFQ.' : 'விவசாயிகள் புகைப்படத்துடன் பட்டியலிடுகிறார்கள்.' },
              { icon: <ShieldCheck className="w-6 h-6" />, step: '3', title: lang === 'en' ? 'Secure Trade' : 'பாதுகாப்பான வணிகம்', desc: lang === 'en' ? 'Pay via UPI escrow. Funds released only after delivery confirmation.' : 'UPI escrow மூலம் பணம். டெலிவரி உறுதியான பிறகே பணம்.' },
            ].map(item => (
              <div key={item.step} className="text-center px-4">
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-3 text-green-700">{item.icon}</div>
                <div className="w-6 h-6 bg-green-700 text-white text-xs font-bold rounded-full flex items-center justify-center mx-auto -mt-7 mb-4 relative">{item.step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">{t(lang, 'featuresTitle')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(f => (
              <div key={f.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Produce */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {lang === 'en' ? 'Featured Produce' : 'சிறப்பு பொருட்கள்'}
            </h2>
            <Link to="/catalog" className="text-sm font-medium text-green-700 hover:text-green-800 flex items-center gap-1">
              {t(lang, 'viewAll')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(p => <ProductCard key={p._id || p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-700 py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <BarChart3 className="w-10 h-10 text-green-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">
            {lang === 'en' ? 'Ready to transform your farm income?' : 'உங்கள் வருமானத்தை மாற்ற தயாரா?'}
          </h2>
          <p className="text-green-100 mb-6">
            {lang === 'en' ? 'Join 10,000+ farmers already selling smarter on Namma Uzhavu.' : '10,000+ விவசாயிகள் ஏற்கனவே நம்ம உழவில் விற்கிறார்கள்.'}
          </p>
          <Link to="/register"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-green-800 font-semibold rounded-xl hover:bg-green-50 transition-colors">
            {lang === 'en' ? 'Get Started Free' : 'இலவசமாக தொடங்கு'} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const { user } = useApp();
  if (user?.role === 'farmer') return <FarmerHome />;
  if (user?.role === 'buyer' || user?.role === 'exporter') return <BuyerHome />;
  return <GuestHome />;
}
