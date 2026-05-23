import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sprout, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../lib/translations';

export default function Navbar() {
  const { lang, setLang, user, setUser } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { to: '/', label: t(lang, 'home') },
    { to: '/catalog', label: t(lang, 'catalog') },
    { to: '/auctions', label: t(lang, 'auctions') },
    { to: '/rfq', label: t(lang, 'rfq') },
  ];

  function handleLogout() {
    setUser(null);
    navigate('/');
  }

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-green-700 rounded-lg flex items-center justify-center">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-green-800 text-lg leading-none">{t(lang, 'appName')}</div>
              <div className="text-xs text-gray-500">{t(lang, 'tagline')}</div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'bg-green-50 text-green-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right section */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'தமிழ்' : 'English'}
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  to={user.role === 'farmer' ? '/farmer/dashboard' : '/buyer/dashboard'}
                  className="px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                >
                  {t(lang, 'dashboard')}
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  {t(lang, 'logout')}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {t(lang, 'login')}
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-green-700 hover:bg-green-800 rounded-lg transition-colors"
                >
                  {t(lang, 'register')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium ${
                isActive(link.to) ? 'bg-green-50 text-green-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => { setLang(lang === 'en' ? 'ta' : 'en'); setMenuOpen(false); }}
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-600 border border-gray-200 rounded-lg"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'தமிழ்' : 'English'}
            </button>
            {user ? (
              <>
                <Link to={user.role === 'farmer' ? '/farmer/dashboard' : '/buyer/dashboard'} onClick={() => setMenuOpen(false)} className="px-4 py-2.5 text-sm font-medium text-green-700 bg-green-50 rounded-lg text-center">{t(lang, 'dashboard')}</Link>
                <button onClick={handleLogout} className="px-4 py-2.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg">{t(lang, 'logout')}</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="px-4 py-2.5 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg text-center">{t(lang, 'login')}</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="px-4 py-2.5 text-sm font-medium text-white bg-green-700 rounded-lg text-center">{t(lang, 'register')}</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
