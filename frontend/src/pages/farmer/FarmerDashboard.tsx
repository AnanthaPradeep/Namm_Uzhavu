import { Link } from 'react-router-dom';
import { Plus, Package, IndianRupee, ListChecks, CheckCircle } from 'lucide-react';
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

export default function FarmerDashboard() {
  const { lang, user } = useApp();
  const [myListings, setMyListings] = useState<any[]>([]);
  const [myOrders, setMyOrders] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalEarnings: 0, pendingOrders: 0, completedOrders: 0, activeListings: 0 });

  useEffect(() => {
    api.farmerProducts().then(({ products }) => setMyListings(products)).catch(() => {});
    api.farmerOrders().then(({ orders }) => setMyOrders(orders)).catch(() => {});
    api.farmerStats().then(s => setStats(s)).catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t(lang, 'farmerDashboard')}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {lang === 'en' ? `Welcome, ${user?.name || 'Farmer'}` : `வரவேற்கிறோம், ${user?.name || 'விவசாயி'}`}
          </p>
        </div>
        <Link to="/farmer/add-listing"
          className="flex items-center gap-2 px-4 py-2.5 bg-green-700 text-white text-sm font-semibold rounded-xl hover:bg-green-800 transition-colors">
          <Plus className="w-4 h-4" /> {t(lang, 'addListing')}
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
        {/* My Listings */}
        <div className="lg:col-span-1">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900">{t(lang, 'myListings')}</h2>
            <Link to="/farmer/listings" className="text-xs text-green-700 font-medium">{t(lang, 'viewAll')}</Link>
          </div>
          <div className="space-y-3">
            {myListings.slice(0, 3).map((p: any) => (
              <div key={p._id || p.id} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm flex gap-3 items-center">
                <img src={p.image} alt={p.name} className="w-14 h-14 rounded-lg object-cover"
                  onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=100&q=60'; }} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm truncate">{lang === 'ta' ? p.nameTa : p.name}</p>
                  <p className="text-xs text-gray-500">{p.availableKg?.toLocaleString()} kg</p>
                  <p className="text-sm font-bold text-green-700">₹{p.pricePerKg}/kg</p>
                </div>
              </div>
            ))}
            <Link to="/farmer/add-listing"
              className="block text-center py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-500 hover:border-green-300 hover:text-green-700 transition-colors">
              + {t(lang, 'addListing')}
            </Link>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-900">{t(lang, 'myOrders')}</h2>
            <Link to="/farmer/orders" className="text-xs text-green-700 font-medium">{t(lang, 'viewAll')}</Link>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs">
                    <th className="px-5 py-3 text-left font-medium">{t(lang, 'orderId')}</th>
                    <th className="px-5 py-3 text-left font-medium">{lang === 'en' ? 'Crop' : 'பயிர்'}</th>
                    <th className="px-5 py-3 text-left font-medium">{lang === 'en' ? 'Buyer' : 'வாங்குபவர்'}</th>
                    <th className="px-5 py-3 text-right font-medium">{t(lang, 'orderAmount')}</th>
                    <th className="px-5 py-3 text-center font-medium">{t(lang, 'orderStatus')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {myOrders.map((order: any) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 text-gray-500 font-mono text-xs">{order._id?.slice(-6) || order.id}</td>
                      <td className="px-5 py-4 font-medium text-gray-900">{order.product?.name || order.productName}</td>
                      <td className="px-5 py-4 text-gray-500 text-xs">{order.buyer?.name || order.buyerName}</td>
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
      </div>
    </div>
  );
}
