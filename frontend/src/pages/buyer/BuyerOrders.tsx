import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowLeft, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';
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

const STATUS_DESC: Record<string, Record<string, string>> = {
  pending: { en: 'Waiting for farmer to confirm', ta: 'விவசாயி உறுதிக்காக காத்திருக்கிறது' },
  confirmed: { en: 'Farmer confirmed · preparing shipment', ta: 'விவசாயி உறுதிப்படுத்தினார் · அனுப்பும் தயாரிப்பு' },
  shipped: { en: 'On the way · Confirm when received', ta: 'வழியில் உள்ளது · கிடைத்தவுடன் உறுதி செய்யுங்கள்' },
  delivered: { en: 'Delivered · Escrow released', ta: 'வழங்கப்பட்டது · Escrow விடுவிக்கப்பட்டது' },
  disputed: { en: 'Dispute raised · Under review', ta: 'புகார் அளிக்கப்பட்டது · ஆய்வில் உள்ளது' },
};

export default function BuyerOrders() {
  const { lang } = useApp();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  function loadOrders() {
    setLoading(true);
    api.buyerOrders()
      .then(({ orders: o }) => setOrders(o as any[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  useEffect(() => { loadOrders(); }, []);

  async function updateStatus(orderId: string, status: string) {
    if (status === 'disputed' && !confirm(lang === 'en' ? 'Raise a dispute for this order?' : 'இந்த ஆர்டரில் புகார் அளிக்கவா?')) return;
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

  const totalSpent = orders
    .filter(o => o.status === 'delivered')
    .reduce((s, o) => s + (o.total || 0), 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-gray-400 hover:text-green-700 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">
            {lang === 'en' ? 'My Orders' : 'என் ஆர்டர்கள்'}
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

      {/* Summary */}
      {!loading && orders.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: lang === 'en' ? 'Orders Placed' : 'ஆர்டர்கள்', value: orders.length, color: 'text-gray-900' },
            {
              label: lang === 'en' ? 'Active' : 'செயலில்',
              value: orders.filter(o => ['pending', 'confirmed', 'shipped'].includes(o.status)).length,
              color: 'text-blue-700',
            },
            {
              label: lang === 'en' ? 'Total Spent' : 'மொத்த செலவு',
              value: `₹${totalSpent.toLocaleString()}`,
              color: 'text-green-700',
            },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-400 mt-1">{s.label}</p>
            </div>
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
            {lang === 'en' ? 'Browse the catalog to place your first order.' : 'முதல் ஆர்டர் வைக்க பட்டியலை பாருங்கள்.'}
          </p>
          <Link to="/catalog" className="text-sm text-green-700 font-semibold hover:underline">
            {t(lang, 'browseCatalog')} →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order: any) => (
            <div key={order._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-semibold text-gray-900">
                      {order.product?.name || '—'}
                    </h3>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${STATUS_COLOR[order.status] || 'bg-gray-50 text-gray-500 border-gray-200'}`}>
                      {STATUS_LABEL[order.status]?.[lang] || order.status}
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 mb-2">
                    {STATUS_DESC[order.status]?.[lang] || ''}
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-500">
                    <span>
                      {lang === 'en' ? 'Farmer' : 'விவசாயி'}:{' '}
                      <b className="text-gray-800">{order.farmer?.name || '—'}</b>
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
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric',
                      hour: '2-digit', minute: '2-digit',
                    })}
                  </div>

                  {order.notes && (
                    <p className="text-xs text-gray-400 mt-1 italic">"{order.notes}"</p>
                  )}
                </div>

                {/* Actions */}
                {order.status === 'shipped' && (
                  <div className="flex flex-col gap-2 shrink-0">
                    <button
                      onClick={() => updateStatus(order._id, 'delivered')}
                      disabled={updating === order._id}
                      className="flex items-center gap-1.5 px-3 py-2 bg-green-600 text-white rounded-lg text-xs font-semibold hover:bg-green-700 transition-colors disabled:opacity-50"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      {t(lang, 'confirmDelivery')}
                    </button>
                    <button
                      onClick={() => updateStatus(order._id, 'disputed')}
                      disabled={updating === order._id}
                      className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg text-xs font-medium hover:bg-red-100 transition-colors disabled:opacity-50"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {t(lang, 'raiseDispute')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 text-center">
        <Link to="/catalog" className="text-sm text-green-700 font-medium hover:underline">
          + {lang === 'en' ? 'Place another order' : 'இன்னொரு ஆர்டர் இடு'}
        </Link>
      </div>
    </div>
  );
}
