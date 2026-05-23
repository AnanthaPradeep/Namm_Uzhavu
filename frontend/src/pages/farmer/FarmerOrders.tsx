import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowLeft, CheckCircle, Truck, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t } from '../../lib/translations';
import { api } from '../../lib/api';

const STATUS_COLOR: Record<string, string> = {
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  confirmed: 'bg-blue-50 text-blue-700 border-blue-200',
  shipped: 'bg-orange-50 text-orange-600 border-orange-200',
  delivered: 'bg-green-50 text-green-700 border-green-200',
  disputed: 'bg-red-50 text-red-600 border-red-200',
};

const STATUS_LABEL: Record<string, Record<string, string>> = {
  pending: { en: 'Pending', ta: 'நிலுவையில்' },
  confirmed: { en: 'Confirmed', ta: 'உறுதிப்படுத்தப்பட்டது' },
  shipped: { en: 'Shipped', ta: 'அனுப்பப்பட்டது' },
  delivered: { en: 'Delivered', ta: 'வழங்கப்பட்டது' },
  disputed: { en: 'Disputed', ta: 'சர்ச்சையில்' },
};

export default function FarmerOrders() {
  const { lang } = useApp();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  function loadOrders() {
    setLoading(true);
    api.farmerOrders()
      .then(({ orders: o }) => setOrders(o as any[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  useEffect(() => { loadOrders(); }, []);

  async function updateStatus(orderId: string, status: string) {
    setUpdating(orderId);
    try {
      await api.updateOrderStatus(orderId, status);
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status } : o));
    } catch (err: any) {
      alert(err.message || 'Failed to update status');
    } finally {
      setUpdating(null);
    }
  }

  const counts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    active: orders.filter(o => ['confirmed', 'shipped'].includes(o.status)).length,
    done: orders.filter(o => o.status === 'delivered').length,
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-gray-400 hover:text-green-700 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">
            {lang === 'en' ? 'Orders Received' : 'பெறப்பட்ட ஆர்டர்கள்'}
          </h1>
        </div>
        <button
          onClick={loadOrders}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-green-700 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          {lang === 'en' ? 'Refresh' : 'புதுப்பி'}
        </button>
      </div>

      {/* Summary chips */}
      {!loading && orders.length > 0 && (
        <div className="flex gap-3 mb-5 flex-wrap">
          {[
            { label: lang === 'en' ? 'All' : 'அனைத்தும்', count: counts.all, color: 'bg-gray-100 text-gray-700' },
            { label: lang === 'en' ? 'Pending' : 'நிலுவை', count: counts.pending, color: 'bg-yellow-50 text-yellow-700' },
            { label: lang === 'en' ? 'Active' : 'செயலில்', count: counts.active, color: 'bg-blue-50 text-blue-700' },
            { label: lang === 'en' ? 'Delivered' : 'வழங்கப்பட்டது', count: counts.done, color: 'bg-green-50 text-green-700' },
          ].map(c => (
            <span key={c.label} className={`px-3 py-1 rounded-full text-xs font-medium ${c.color}`}>
              {c.label}: {c.count}
            </span>
          ))}
        </div>
      )}

      {loading ? (
        <div className="text-center py-16 text-gray-400">{t(lang, 'loading')}</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20">
          <Package className="w-14 h-14 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-500 mb-2 font-medium">
            {lang === 'en' ? 'No orders yet' : 'இன்னும் ஆர்டர்கள் இல்லை'}
          </p>
          <p className="text-sm text-gray-400 mb-4">
            {lang === 'en' ? 'List your crops to start receiving orders from buyers.' : 'வாங்குபவர்களிடமிருந்து ஆர்டர்கள் பெற உங்கள் பயிரை பட்டியலிடுங்கள்.'}
          </p>
          <Link to="/farmer/add-listing" className="text-sm text-green-700 font-semibold hover:underline">
            {t(lang, 'addListing')} →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order: any) => (
            <div key={order._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-semibold text-gray-900">{order.product?.name || '—'}</h3>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${STATUS_COLOR[order.status] || 'bg-gray-50 text-gray-500 border-gray-200'}`}>
                      {STATUS_LABEL[order.status]?.[lang] || order.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-500">
                    <span>
                      {lang === 'en' ? 'Buyer' : 'வாங்குபவர்'}:{' '}
                      <b className="text-gray-800">{order.buyer?.name || '—'}</b>
                    </span>
                    <span>
                      {lang === 'en' ? 'Qty' : 'அளவு'}:{' '}
                      <b className="text-gray-800">{order.quantity} kg</b>
                    </span>
                    <span>
                      {lang === 'en' ? 'Rate' : 'விலை'}:{' '}
                      <b className="text-gray-800">₹{order.pricePerKg}/kg</b>
                    </span>
                    <span>
                      {lang === 'en' ? 'Total' : 'மொத்தம்'}:{' '}
                      <b className="text-green-700">₹{order.total?.toLocaleString()}</b>
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </div>
                  {order.notes && (
                    <p className="text-xs text-gray-400 mt-1 italic">"{order.notes}"</p>
                  )}
                  {order.status === 'delivered' && order.escrowReleased && (
                    <p className="text-xs text-green-600 mt-1 font-medium">
                      ✓ {lang === 'en' ? 'Escrow released · Payment received' : 'Escrow விடுவிக்கப்பட்டது · பணம் கிடைத்தது'}
                    </p>
                  )}
                </div>

                <div className="flex gap-2 shrink-0">
                  {order.status === 'pending' && (
                    <button
                      onClick={() => updateStatus(order._id, 'confirmed')}
                      disabled={updating === order._id}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-medium hover:bg-blue-100 transition-colors disabled:opacity-50"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Confirm' : 'உறுதி செய்'}
                    </button>
                  )}
                  {order.status === 'confirmed' && (
                    <button
                      onClick={() => updateStatus(order._id, 'shipped')}
                      disabled={updating === order._id}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 text-orange-600 border border-orange-200 rounded-lg text-xs font-medium hover:bg-orange-100 transition-colors disabled:opacity-50"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Mark Shipped' : 'அனுப்பப்பட்டது'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
