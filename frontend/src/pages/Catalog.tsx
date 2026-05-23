import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../lib/translations';
import { INDIAN_STATES, type Product } from '../lib/mockData';
import { api } from '../lib/api';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['grains', 'vegetables', 'fruits', 'spices', 'dairy'] as const;

export default function Catalog() {
  const { lang } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [state, setState] = useState('');
  const [organic, setOrganic] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const categoryLabel: Record<string, string> = {
    grains: t(lang, 'grains'),
    vegetables: t(lang, 'vegetables'),
    fruits: t(lang, 'fruits'),
    spices: t(lang, 'spices'),
    dairy: t(lang, 'dairy'),
  };

  useEffect(() => {
    setLoading(true);
    const params: Record<string, string> = {};
    if (category) params.category = category;
    if (state) params.state = state;
    if (organic) params.organic = 'true';
    if (search) params.search = search;
    api.getProducts(params)
      .then(({ products: p }) => setProducts(p as Product[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category, state, organic, search]);

  const filtered = products;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{t(lang, 'catalogTitle')}</h1>

      {/* Search & Filter Bar */}
      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t(lang, 'searchPlaceholder')}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2.5 border rounded-xl text-sm font-medium transition-colors ${showFilters ? 'bg-green-700 text-white border-green-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          {lang === 'en' ? 'Filters' : 'வடிகட்டி'}
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">{t(lang, 'filterByCategory')}</label>
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
              <option value="">{t(lang, 'allCategories')}</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{categoryLabel[c]}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">{t(lang, 'filterByState')}</label>
            <select value={state} onChange={e => setState(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
              <option value="">{t(lang, 'allStates')}</option>
              {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={organic} onChange={e => setOrganic(e.target.checked)}
                className="w-4 h-4 accent-green-700 rounded" />
              <span className="text-sm text-gray-700">{t(lang, 'organicTag')} {lang === 'en' ? 'only' : 'மட்டும்'}</span>
            </label>
          </div>
        </div>
      )}

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        <button onClick={() => setCategory('')}
          className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border transition-colors ${!category ? 'bg-green-700 text-white border-green-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
          {t(lang, 'allCategories')}
        </button>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCategory(c === category ? '' : c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border transition-colors ${category === c ? 'bg-green-700 text-white border-green-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
            {categoryLabel[c]}
          </button>
        ))}
      </div>

      {/* Results */}
      <p className="text-sm text-gray-500 mb-4">{loading ? t(lang, 'loading') : `${filtered.length} ${lang === 'en' ? 'products found' : 'பொருட்கள் கண்டுபிடிக்கப்பட்டன'}`}</p>

      {loading ? (
        <div className="text-center py-20 text-gray-400">{t(lang, 'loading')}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg">{t(lang, 'noData')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p: Product) => (
            <ProductCard key={p._id ?? p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
