import { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../lib/translations';
import { INDIAN_STATES, type RFQ } from '../lib/mockData';
import { api } from '../lib/api';

export default function PostRFQ() {
  const { lang } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rfqs, setRFQs] = useState<RFQ[]>([]);
  const [form, setForm] = useState({
    cropName: '', quantity: '', maxPrice: '', deliveryDate: '', location: '', notes: '',
  });

  useEffect(() => {
    api.getRFQs().then(({ rfqs: r }) => setRFQs(r as RFQ[])).catch(() => {});
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.createRFQ({ ...form, quantity: Number(form.quantity), maxPrice: Number(form.maxPrice) });
      setSubmitted(true);
      const { rfqs: r } = await api.getRFQs();
      setRFQs(r as RFQ[]);
    } catch { /* show submitted state anyway */ setSubmitted(true); }
    finally { setLoading(false); }
  }

  if (submitted) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {lang === 'en' ? 'RFQ Submitted!' : 'கோரிக்கை சமர்ப்பிக்கப்பட்டது!'}
        </h2>
        <p className="text-gray-500 text-sm mb-6">{t(lang, 'rfqPostedSuccess')}</p>
        <button onClick={() => setSubmitted(false)}
          className="px-6 py-2.5 bg-green-700 text-white font-medium rounded-xl hover:bg-green-800 transition-colors text-sm">
          {lang === 'en' ? 'Post Another RFQ' : 'மற்றொரு கோரிக்கை இடு'}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{t(lang, 'rfqTitle')}</h1>
          <p className="text-sm text-gray-500 mb-6">
            {lang === 'en' ? 'Post your requirement and receive quotes from multiple farmers within hours.' : 'உங்கள் தேவையை பதிவிடுங்கள், சில மணி நேரத்தில் பல விவசாயிகளிடமிருந்து மேற்கோள்கள் பெறுங்கள்.'}
          </p>
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'rfqCrop')} *</label>
                  <input name="cropName" value={form.cropName} onChange={handleChange} required
                    placeholder={lang === 'en' ? 'e.g. Onion, Tomato, Rice' : 'எ.கா. வெங்காயம், தக்காளி, அரிசி'}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'rfqQuantity')} *</label>
                  <input name="quantity" type="number" value={form.quantity} onChange={handleChange} required placeholder="e.g. 5000"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'rfqMaxPrice')} *</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                    <input name="maxPrice" type="number" value={form.maxPrice} onChange={handleChange} required placeholder="0.00"
                      className="w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'rfqDeliveryDate')} *</label>
                  <input name="deliveryDate" type="date" value={form.deliveryDate} onChange={handleChange} required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'rfqDeliveryLocation')} *</label>
                  <select name="location" value={form.location} onChange={handleChange} required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="">{t(lang, 'selectState')}</option>
                    {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'rfqNotes')}</label>
                  <textarea name="notes" value={form.notes} onChange={handleChange} rows={3}
                    placeholder={lang === 'en' ? 'Grade requirements, packaging preferences, quality standards...' : 'தரம், பேக்கேஜிங் விருப்பங்கள், தர தரநிலைகள்...'}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none" />
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="w-full py-3 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 transition-colors disabled:opacity-60">
                {loading ? t(lang, 'loading') : t(lang, 'submitRFQ')}
              </button>
            </form>
          </div>
        </div>

        {/* Active RFQs sidebar */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {lang === 'en' ? 'Recent RFQs' : 'சமீபத்திய கோரிக்கைகள்'}
          </h2>
          <div className="space-y-3">
            {rfqs.map(rfq => (
              <div key={rfq.id} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-medium text-gray-900 text-sm">{rfq.cropName}</span>
                  <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full">{rfq.responses} {lang === 'en' ? 'replies' : 'பதில்கள்'}</span>
                </div>
                <p className="text-xs text-gray-500">{rfq.quantity.toLocaleString()} kg · Max ₹{rfq.maxPrice}/kg</p>
                <p className="text-xs text-gray-400 mt-1">{rfq.location} · {rfq.buyerName}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
