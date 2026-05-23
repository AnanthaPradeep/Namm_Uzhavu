import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t } from '../../lib/translations';
import { INDIAN_STATES } from '../../lib/mockData';

const CATEGORIES = ['grains', 'vegetables', 'fruits', 'spices', 'dairy'] as const;

export default function AddListing() {
  const { lang } = useApp();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    cropName: '', variety: '', category: '', quantity: '', pricePerKg: '',
    harvestDate: '', state: '', district: '', description: '', isFssai: false, isOrganic: false,
  });

  const categoryLabel: Record<string, string> = {
    grains: t(lang, 'grains'), vegetables: t(lang, 'vegetables'),
    fruits: t(lang, 'fruits'), spices: t(lang, 'spices'), dairy: t(lang, 'dairy'),
  };

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const target = e.target as HTMLInputElement;
    setForm(prev => ({ ...prev, [target.name]: target.type === 'checkbox' ? target.checked : target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 900);
  }

  if (submitted) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {lang === 'en' ? 'Listing Submitted!' : 'பட்டியல் சமர்ப்பிக்கப்பட்டது!'}
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          {lang === 'en' ? 'Your crop listing is now live. Buyers will start contacting you soon.' : 'உங்கள் பயிர் பட்டியல் இப்போது நேரடியாக உள்ளது. வாங்குபவர்கள் விரைவில் தொடர்பு கொள்வார்கள்.'}
        </p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate('/farmer/dashboard')}
            className="px-5 py-2.5 bg-green-700 text-white font-medium rounded-xl hover:bg-green-800 text-sm">
            {t(lang, 'dashboard')}
          </button>
          <button onClick={() => setSubmitted(false)}
            className="px-5 py-2.5 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 text-sm">
            {lang === 'en' ? 'Add Another' : 'மேலும் சேர்'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft className="w-4 h-4" /> {t(lang, 'backToHome')}
      </button>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{t(lang, 'addListingTitle')}</h1>
      <p className="text-sm text-gray-500 mb-8">
        {lang === 'en' ? 'Fill in the details below to list your produce on the marketplace.' : 'சந்தையில் உங்கள் பொருட்களை பட்டியலிட கீழே விவரங்களை நிரப்புங்கள்.'}
      </p>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'cropName')} *</label>
              <input name="cropName" value={form.cropName} onChange={handleChange} required
                placeholder={lang === 'en' ? 'e.g. Tomato' : 'எ.கா. தக்காளி'}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'variety')}</label>
              <input name="variety" value={form.variety} onChange={handleChange}
                placeholder={lang === 'en' ? 'e.g. Hybrid F1' : 'எ.கா. ஹைப்ரிட் F1'}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'category')} *</label>
              <select name="category" value={form.category} onChange={handleChange} required
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="">{t(lang, 'selectCategory')}</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{categoryLabel[c]}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'quantity')} *</label>
              <input name="quantity" type="number" value={form.quantity} onChange={handleChange} required placeholder="1000"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'pricePerKg')} *</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                <input name="pricePerKg" type="number" value={form.pricePerKg} onChange={handleChange} required placeholder="0.00"
                  className="w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'harvestDate')}</label>
              <input name="harvestDate" type="date" value={form.harvestDate} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'state')} *</label>
              <select name="state" value={form.state} onChange={handleChange} required
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="">{t(lang, 'selectState')}</option>
                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'district')}</label>
              <input name="district" value={form.district} onChange={handleChange}
                placeholder={lang === 'en' ? 'e.g. Thanjavur' : 'எ.கா. தஞ்சாவூர்'}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'description')}</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={3}
                placeholder={lang === 'en' ? 'Quality details, grade, certifications...' : 'தர விவரங்கள், தரம், சான்றிதழ்கள்...'}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none" />
            </div>
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t(lang, 'uploadPhotos')}</label>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-green-300 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-400">
                {lang === 'en' ? 'Click to upload or drag & drop' : 'கிளிக் செய்து பதிவேற்றவும் அல்லது இழுத்து விடவும்'}
              </p>
              <p className="text-xs text-gray-300 mt-1">PNG, JPG up to 10MB</p>
            </div>
          </div>

          {/* Certifications */}
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" name="isFssai" checked={form.isFssai}
                onChange={handleChange} className="w-4 h-4 accent-green-700 rounded" />
              <span className="text-sm font-medium text-gray-700">{t(lang, 'isFssai')}</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" name="isOrganic" checked={form.isOrganic}
                onChange={handleChange} className="w-4 h-4 accent-green-700 rounded" />
              <span className="text-sm font-medium text-gray-700">{t(lang, 'isOrganic')}</span>
            </label>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 transition-colors disabled:opacity-60">
            {loading ? t(lang, 'loading') : t(lang, 'submitListing')}
          </button>
        </form>
      </div>
    </div>
  );
}
