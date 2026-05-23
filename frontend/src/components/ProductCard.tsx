import { ShieldCheck, Leaf, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../lib/mockData';
import { useApp } from '../context/AppContext';
import { t } from '../lib/translations';

interface Props {
  product: Product;
  onBuy?: (p: Product) => void;
  onRFQ?: (p: Product) => void;
}

export default function ProductCard({ product, onBuy, onRFQ }: Props) {
  const { lang } = useApp();
  const p = product as any;
  const name = lang === 'ta' ? (product.nameTa || product.name) : product.name;
  const farmer = lang === 'ta'
    ? (product.farmerNameTa || p.farmer?.name || '')
    : (product.farmerName || p.farmer?.name || '');

  const productId = (product as any)._id || product.id;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative">
        <Link to={`/catalog/${productId}`}>
          <img
            src={product.image}
            alt={name}
            className="w-full h-44 object-cover hover:opacity-95 transition-opacity"
            onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80'; }}
          />
        </Link>
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {product.isVerified && (
            <span className="flex items-center gap-1 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full font-medium">
              <ShieldCheck className="w-3 h-3" /> {t(lang, 'verified')}
            </span>
          )}
          {product.isFssai && (
            <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
              {t(lang, 'fssaiTag')}
            </span>
          )}
          {product.isOrganic && (
            <span className="flex items-center gap-1 bg-green-600 text-white text-xs px-2 py-0.5 rounded-full font-medium">
              <Leaf className="w-3 h-3" /> {t(lang, 'organicTag')}
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <Link to={`/catalog/${productId}`} className="hover:text-green-700 transition-colors">
            <h3 className="font-semibold text-gray-900 text-base leading-tight">{name}</h3>
          </Link>
          <span className="text-lg font-bold text-green-700 whitespace-nowrap ml-2">
            ₹{product.pricePerKg}<span className="text-xs font-normal text-gray-400">{t(lang, 'perKg')}</span>
          </span>
        </div>
        <p className="text-xs text-gray-500 mb-2">{product.variety}</p>
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
          <MapPin className="w-3 h-3" />
          {farmer} · {product.district || p.farmer?.district}, {product.state || p.farmer?.state}
        </div>
        <div className="flex justify-between text-xs text-gray-400 mb-4">
          <span>{t(lang, 'minOrder')}: <span className="text-gray-700 font-medium">{product.minOrderKg} kg</span></span>
          <span>{lang === 'en' ? 'Available' : 'கிடைக்கும்'}: <span className="text-gray-700 font-medium">{product.availableKg.toLocaleString()} kg</span></span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onBuy?.(product)}
            className="flex-1 py-2 text-sm font-medium text-white bg-green-700 hover:bg-green-800 rounded-lg transition-colors"
          >
            {t(lang, 'buyNow')}
          </button>
          <button
            onClick={() => onRFQ?.(product)}
            className="flex-1 py-2 text-sm font-medium text-green-700 border border-green-700 hover:bg-green-50 rounded-lg transition-colors"
          >
            {t(lang, 'postRFQ')}
          </button>
        </div>
      </div>
    </div>
  );
}
