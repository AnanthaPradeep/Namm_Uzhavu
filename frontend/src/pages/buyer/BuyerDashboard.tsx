import { Link } from 'react-router-dom';
import { ShoppingCart, IndianRupee, FileText, Package } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t } from '../../lib/translations';
import { api } from '../../lib/api';
import StatCard from '../../components/StatCard';
import { useEffect, useState } from 'react';

const STATUS_COLOR: Record<string, string> = {
  pending: 'bg-yellow-50 text-yellow-700',
  confirmed: 'bg-blue-50 text-blue-700',
  shipped: 'bg-orange-50 text-orange-600',
  delivered: 'bg-green-50 text-green-700',
  disputed: 'bg-red-50 text-red-600',
};

export default function BuyerDashboard() {
  const { lang, user } = useApp();
  const [myOrders, setMyOrders] = useState<any[]>([]);
  const [myRFQs, setMyRFQs] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalSpent: 0, ordersPlaced: 0, rfqPosted: 0, activeOrders: 0 });

  useEffect(() => {
    api.buyerOrders().then(({ orders }) => setMyOrders(orders)).catch(() => {});
    api.buyerRFQs().then(({ rfqs }) => setMyRFQs(rfqs)).catch(() => {});
    api.buyerStats().then(s => setStats(s)).catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t(lang, 'buyerDashboard')}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {lang === 'en' ? `Welcome, ${user?.name || 'Buyer'}` : `வரவேற்கிறோம், ${user?.name || 'வாங்குபவர்'}`}
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/catalog"
            className="px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-colors">
            {t(lang, 'browseCatalog')}
          </Link>
          <Link to="/rfq"
            className="flex items-center gap-2 px-4 py-2.5 bg-green-700 text-white text-sm font-semibold rounded-xl hover:bg-green-800 transition-colors">
            <FileText className="w-4 h-4" /> {t(lang, 'rfq')}
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label={t(lang, 'totalSpent')} value={`₹${stats.totalSpent.toLocaleString()}`} icon={<IndianRupee className="w-5 h-5" />} color="green" />
        <StatCard label={t(lang, 'ordersPlaced')} value={stats.ordersPlaced} icon={<ShoppingCart className="w-5 h-5" />} color="blue" />
        <StatCard label={t(lang, 'rfqPosted')} value={stats.rfqPosted} icon={<FileText className="w-5 h-5" />} color="orange" />
        <StatCard label={t(lang, 'activeOrders')} value={stats.activeOrders} icon={<Package className="w-5 h-5" />} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900">{t(lang, 'myOrders')}</h2>
            <Link to="/buyer/orders" className="text-xs text-green-700 font-medium">{t(lang, 'viewAll')}</Link>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs">
                    <th className="px-5 py-3 text-left font-medium">{t(lang, 'orderId')}</th>
                    <th className="px-5 py-3 text-left font-medium">{lang === 'en' ? 'Crop' : 'பயிர்'}</th>
                    <th className="px-5 py-3 text-left font-medium">{lang === 'en' ? 'Farmer' : 'விவசாயி'}</th>
                    <th className="px-5 py-3 text-right font-medium">{t(lang, 'orderAmount')}</th>
                    <th className="px-5 py-3 text-center font-medium">{t(lang, 'orderStatus')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {myOrders.map((order: any) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 text-gray-500 font-mono text-xs">{order._id?.slice(-6) || order.id}</td>
                      <td className="px-5 py-4 font-medium text-gray-900">{order.product?.name || order.productName}</td>
                      <td className="px-5 py-4 text-gray-500 text-xs">{order.farmer?.name || order.farmerName}</td>
                      <td className="px-5 py-4 text-right font-semibold text-gray-900">₹{order.total.toLocaleString()}</td>
                      <td className="px-5 py-4 text-center">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLOR[order.status]}`}>
                          {t(lang, `status${order.status.charAt(0).toUpperCase() + order.status.slice(1)}` as Parameters<typeof t>[1])}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* My RFQs */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900">{t(lang, 'myRFQs')}</h2>
            <Link to="/rfq" className="text-xs text-green-700 font-medium">+ {lang === 'en' ? 'New' : 'புதியது'}</Link>
          </div>
          <div className="space-y-3">
            {myRFQs.map((rfq: any) => (
              <div key={rfq._id || rfq.id} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                <div className="flex justify-between items-start mb-1.5">
                  <span className="font-semibold text-gray-900 text-sm">{rfq.cropName}</span>
                  <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">
                    {rfq.responses?.length ?? rfq.responses ?? 0} {lang === 'en' ? 'quotes' : 'மேற்கோள்கள்'}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{rfq.quantity.toLocaleString()} kg · Max ₹{rfq.maxPrice}/kg</p>
                <p className="text-xs text-gray-400 mt-0.5">{rfq.location} · {lang === 'en' ? 'by' : 'தேதி'} {rfq.deliveryDate}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
