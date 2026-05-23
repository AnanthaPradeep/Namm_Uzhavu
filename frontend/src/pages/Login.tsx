import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../lib/translations';
import { api } from '../lib/api';

export default function Login() {
  const { lang, setUser } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [role, setRole] = useState<'farmer' | 'buyer'>('farmer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token, user: u } = await api.login({ email, password }) as { token: string; user: { id: string; name: string; email: string; role: 'farmer' | 'buyer' | 'exporter' } };
      setUser(u, token);
      navigate(u.role === 'farmer' ? '/farmer/dashboard' : '/buyer/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 w-full max-w-md p-8">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center mb-3">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">{t(lang, 'loginTitle')}</h1>
          <p className="text-sm text-gray-500 mt-1">{t(lang, 'loginSubtitle')}</p>
        </div>

        {/* Role Toggle */}
        <div className="flex rounded-xl overflow-hidden border border-gray-200 mb-6">
          {(['farmer', 'buyer'] as const).map(r => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
                role === r ? 'bg-green-700 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {r === 'farmer' ? `🌾 ${t(lang, 'farmer')}` : `🏪 ${t(lang, 'buyer')}`}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'email')}</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{t(lang, 'password')}</label>
            <div className="relative">
              <input
                type={showPwd ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent pr-10"
              />
              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 transition-colors disabled:opacity-60 mt-2"
          >
            {loading ? t(lang, 'loading') : t(lang, 'signIn')}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          {t(lang, 'noAccount')}{' '}
          <Link to="/register" className="text-green-700 font-medium hover:underline">
            {t(lang, 'register')}
          </Link>
        </p>
      </div>
    </div>
  );
}
