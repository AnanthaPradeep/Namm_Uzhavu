import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../lib/translations';
import { INDIAN_STATES } from '../lib/mockData';
import { api } from '../lib/api';

type Role = 'farmer' | 'buyer' | 'exporter';

export default function Register() {
  const { lang, setUser } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const defaultRole = (location.state as { role?: Role })?.role ?? 'farmer';

  const [role, setRole] = useState<Role>(defaultRole);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '', state: '', gstin: '', aadhaar: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirm) { setError(lang === 'en' ? 'Passwords do not match.' : 'கடவுச்சொல் பொருந்தவில்லை.'); return; }
    setError('');
    setLoading(true);
    try {
      const { token, user: u } = await api.register({
        name: form.name, email: form.email, password: form.password,
        role, phone: form.phone, state: form.state,
        gstin: form.gstin, aadhaar: form.aadhaar,
      }) as { token: string; user: { id: string; name: string; email: string; role: 'farmer' | 'buyer' | 'exporter'; state?: string; phone?: string } };
      setUser(u, token);
      navigate(role === 'farmer' ? '/farmer/dashboard' : '/buyer/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  const roles: { value: Role; emoji: string; label: string }[] = [
    { value: 'farmer', emoji: '🌾', label: t(lang, 'farmer') },
    { value: 'buyer', emoji: '🏪', label: t(lang, 'buyer') },
    { value: 'exporter', emoji: '🌍', label: t(lang, 'exporter') },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 w-full max-w-lg p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center mb-3">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">{t(lang, 'registerTitle')}</h1>
          <p className="text-sm text-gray-500 mt-1">{t(lang, 'registerSubtitle')}</p>
        </div>

        {/* Role Selector */}
        <div className="flex gap-2 mb-6">
          {roles.map(r => (
            <button
              key={r.value}
              onClick={() => setRole(r.value)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                role === r.value
                  ? 'bg-green-700 text-white border-green-700'
                  : 'border-gray-200 text-gray-600 hover:border-green-300 hover:bg-green-50'
              }`}
            >
              {r.emoji} {r.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'fullName')}</label>
              <input name="name" value={form.name} onChange={handleChange} required placeholder={lang === 'en' ? 'Your full name' : 'உங்கள் முழு பெயர்'}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'email')}</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@example.com"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'phone')}</label>
              <input name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 99999 99999"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'state')}</label>
              <select name="state" value={form.state} onChange={handleChange} required
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white">
                <option value="">{t(lang, 'selectState')}</option>
                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {role === 'farmer' ? t(lang, 'aadhaar') : t(lang, 'gstin')}
              </label>
              <input
                name={role === 'farmer' ? 'aadhaar' : 'gstin'}
                value={role === 'farmer' ? form.aadhaar : form.gstin}
                onChange={handleChange}
                placeholder={role === 'farmer' ? 'XXXX XXXX XXXX' : '27AAPFU0939F1ZV'}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'password')}</label>
              <input name="password" type="password" value={form.password} onChange={handleChange} required placeholder="••••••••"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'confirmPassword')}</label>
              <input name="confirm" type="password" value={form.confirm} onChange={handleChange} required placeholder="••••••••"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
          </div>

          {error && <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">{error}</p>}

          <button type="submit" disabled={loading}
            className="w-full py-3 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 transition-colors disabled:opacity-60 mt-2">
            {loading ? t(lang, 'loading') : t(lang, 'signUp')}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          {t(lang, 'hasAccount')}{' '}
          <Link to="/login" className="text-green-700 font-medium hover:underline">{t(lang, 'login')}</Link>
        </p>
      </div>
    </div>
  );
}
