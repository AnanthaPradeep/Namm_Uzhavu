import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck, Leaf, MapPin, Package, ArrowLeft,
  CheckCircle, Phone, CalendarDays,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../lib/translations';
import { api } from '../lib/api';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { lang, user } = useApp();
  const navigate = useNavigate();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState('');
  const [notes, setNotes] = useState('');
  const [ordering, setOrdering] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    api.getProduct(id)
      .then(({ product: p }) => setProduct(p))
      .catch(() => navigate('/catalog'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  async function handleOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setError('');
    setOrdering(true);
    try {
      await api.createOrder({ productId: product._id, quantity: Number(qty), notes });
      setSuccess(true);
      setQty('');
      setNotes('');
    } catch (err: any) {
      setError(err.message || 'Order failed');
    } finally {
      setOrdering(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32 text-gray-400">
        {t(lang, 'loading')}
      </div>
    );
  }
  if (!product) return null;

  const name = lang === 'ta' && product.nameTa ? product.nameTa : product.name;
  const farmerName = product.farmer?.name || product.farmerName || '—';
  const farmerState = product.farmer?.state || product.state || '';
  const farmerDistrict = product.farmer?.district || product.district || '';
  const farmerPhone = product.farmer?.phone;

  const CATEGORY_LABEL: Record<string, string> = {
    grains: t(lang, 'grains'),
    vegetables: t(lang, 'vegetables'),
    fruits: t(lang, 'fruits'),
    spices: t(lang, 'spices'),
    dairy: t(lang, 'dairy'),
  };

  const canOrder = user?.role === 'buyer' || user?.role === 'exporter';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/catalog" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-green-700 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        {lang === 'en' ? 'Back to Catalog' : 'பட்டியலுக்கு திரும்பு'}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Image & Badges */}
        <div>
          <div className="rounded-2xl overflow-hidden bg-gray-100">
            <img
              src={product.image}
              alt={name}
              className="w-full h-80 object-cover"
              onError={e => {
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80';
              }}
            />
          </div>

          <div className="flex gap-2 mt-3 flex-wrap">
            {product.isVerified && (
              <span className="flex items-center gap-1 bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full font-medium border border-blue-200">
                <ShieldCheck className="w-3.5 h-3.5" /> {t(lang, 'verified')}
              </span>
            )}
            {product.isFssai && (
              <span className="bg-orange-50 text-orange-600 text-xs px-3 py-1 rounded-full font-medium border border-orange-200">
                FSSAI {lang === 'en' ? 'Certified' : 'சான்றிதழ்'}
              </span>
            )}
            {product.isOrganic && (
              <span className="flex items-center gap-1 bg-green-50 text-green-700 text-xs px-3 py-1 rounded-full font-medium border border-green-200">
                <Leaf className="w-3.5 h-3.5" /> {t(lang, 'organicTag')}
              </span>
            )}
          </div>

          {/* Farmer Info */}
          <div className="mt-5 bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              {lang === 'en' ? 'Seller Info' : 'விற்பனையாளர்'}
            </h3>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-base shrink-0">
                {farmerName.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900">{farmerName}</p>
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                  <MapPin className="w-3 h-3" />
                  {farmerDistrict && farmerState ? `${farmerDistrict}, ${farmerState}` : farmerState || farmerDistrict || '—'}
                </div>
                {farmerPhone && (
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                    <Phone className="w-3 h-3" /> {farmerPhone}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Details & Order */}
        <div>
          <p className="text-sm text-gray-400 mb-1">
            {product.variety} · {CATEGORY_LABEL[product.category] || product.category}
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{name}</h1>

          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-4xl font-bold text-green-700">₹{product.pricePerKg}</span>
            <span className="text-gray-400 text-sm">{t(lang, 'perKg')}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-400 mb-1">{t(lang, 'minOrder')}</p>
              <p className="font-bold text-gray-900 text-lg">{product.minOrderKg} kg</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-400 mb-1">{lang === 'en' ? 'Available' : 'கிடைக்கும்'}</p>
              <p className="font-bold text-gray-900 text-lg">{product.availableKg?.toLocaleString()} kg</p>
            </div>
          </div>

          {product.harvestDate && (
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <CalendarDays className="w-4 h-4 text-gray-400" />
              <span>
                {lang === 'en' ? 'Harvested' : 'அறுவடை'}: {new Date(product.harvestDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>
          )}

          {product.description && (
            <p className="text-sm text-gray-600 leading-relaxed mb-5 bg-gray-50 rounded-xl p-4 border border-gray-100">
              {product.description}
            </p>
          )}

          {/* Order section */}
          {canOrder ? (
            success ? (
              <div className="flex flex-col items-center gap-3 py-8 bg-green-50 rounded-2xl border border-green-200">
                <CheckCircle className="w-10 h-10 text-green-600" />
                <p className="font-semibold text-green-800">
                  {lang === 'en' ? 'Order placed successfully!' : 'ஆர்டர் வெற்றிகரமாக இடப்பட்டது!'}
                </p>
                <p className="text-xs text-green-600 text-center px-4">
                  {lang === 'en'
                    ? 'The farmer will confirm your order soon. Payment is held in escrow until delivery.'
                    : 'விவசாயி உங்கள் ஆர்டரை விரைவில் உறுதி செய்வார். டெலிவரி வரை பணம் escrow-ல் இருக்கும்.'}
                </p>
                <div className="flex gap-4 mt-1">
                  <button
                    onClick={() => setSuccess(false)}
                    className="text-sm text-green-700 font-medium hover:underline"
                  >
                    {lang === 'en' ? 'Order again' : 'மீண்டும் ஆர்டர்'}
                  </button>
                  <Link to="/buyer/orders" className="text-sm text-blue-700 font-medium hover:underline">
                    {lang === 'en' ? 'View my orders →' : 'என் ஆர்டர்கள் →'}
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleOrder} className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Package className="w-4 h-4 text-green-700" />
                  {lang === 'en' ? 'Place an Order' : 'ஆர்டர் இடு'}
                </h3>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 mb-3 border border-red-200">
                    {error}
                  </p>
                )}

                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {lang === 'en' ? 'Quantity (kg)' : 'அளவு (கிலோ)'}
                    <span className="text-gray-400 font-normal ml-2 text-xs">
                      {lang === 'en'
                        ? `min ${product.minOrderKg} · max ${product.availableKg?.toLocaleString()}`
                        : `குறைந்தது ${product.minOrderKg} · அதிகபட்சம் ${product.availableKg?.toLocaleString()}`}
                    </span>
                  </label>
                  <input
                    type="number"
                    required
                    min={product.minOrderKg}
                    max={product.availableKg}
                    value={qty}
                    onChange={e => setQty(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    placeholder={`e.g. ${product.minOrderKg}`}
                  />
                </div>

                {qty && Number(qty) >= product.minOrderKg && (
                  <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 mb-3 flex justify-between items-center">
                    <span className="text-sm text-green-700">
                      {lang === 'en' ? 'Estimated total' : 'மதிப்பீட்டு மொத்தம்'}
                    </span>
                    <span className="font-bold text-green-800 text-xl">
                      ₹{(Number(qty) * product.pricePerKg).toLocaleString()}
                    </span>
                  </div>
                )}

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {lang === 'en' ? 'Notes (optional)' : 'குறிப்புகள் (விரும்பினால்)'}
                  </label>
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    rows={2}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none bg-white"
                    placeholder={lang === 'en' ? 'Delivery requirements, grade preference...' : 'டெலிவரி தேவைகள், தர விருப்பம்...'}
                  />
                </div>

                <button
                  type="submit"
                  disabled={ordering}
                  className="w-full py-3 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-xl transition-colors disabled:opacity-60 text-sm"
                >
                  {ordering
                    ? t(lang, 'loading')
                    : lang === 'en' ? 'Confirm Order' : 'ஆர்டர் உறுதி செய்'}
                </button>
                <p className="text-xs text-gray-400 text-center mt-2">
                  {lang === 'en'
                    ? '🔒 Payment via UPI escrow · Released only on delivery'
                    : '🔒 UPI escrow மூலம் பணம் · டெலிவரியில் மட்டும் விடுவிப்பு'}
                </p>
              </form>
            )
          ) : user?.role === 'farmer' ? (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-700">
              {lang === 'en'
                ? 'You are logged in as a farmer. Switch to a buyer account to place orders.'
                : 'நீங்கள் விவசாயியாக உள்நுழைந்துள்ளீர்கள். ஆர்டர் வைக்க வாங்குபவர் கணக்கு தேவை.'}
            </div>
          ) : (
            <div>
              <Link
                to="/login"
                className="block w-full py-3 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-xl text-center transition-colors text-sm"
              >
                {lang === 'en' ? 'Login to Place Order' : 'ஆர்டர் வைக்க உள்நுழையுங்கள்'}
              </Link>
              <p className="text-xs text-center text-gray-400 mt-2">
                {lang === 'en' ? "Don't have an account?" : 'கணக்கு இல்லையா?'}{' '}
                <Link to="/register" className="text-green-700 font-medium hover:underline">
                  {t(lang, 'register')}
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
