import { Sprout } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../lib/translations';

export default function Footer() {
  const { lang } = useApp();
  return (
    <footer className="bg-green-900 text-green-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Sprout className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white text-lg">{t(lang, 'appName')}</span>
            </div>
            <p className="text-sm text-green-300">{t(lang, 'tagline')}</p>
            <p className="text-xs text-green-400 mt-2">
              {lang === 'en'
                ? 'Empowering 10,000+ farmers across India with direct market access.'
                : 'இந்தியா முழுவதும் 10,000+ விவசாயிகளுக்கு நேரடி சந்தை அணுகல்.'}
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">{lang === 'en' ? 'Quick Links' : 'விரைவு இணைப்புகள்'}</h4>
            <ul className="space-y-1.5 text-sm text-green-300">
              <li><a href="/catalog" className="hover:text-white">{t(lang, 'catalog')}</a></li>
              <li><a href="/auctions" className="hover:text-white">{t(lang, 'auctions')}</a></li>
              <li><a href="/rfq" className="hover:text-white">{t(lang, 'rfq')}</a></li>
              <li><a href="/register" className="hover:text-white">{t(lang, 'register')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">{lang === 'en' ? 'Compliance' : 'இணங்குதல்'}</h4>
            <ul className="space-y-1.5 text-sm text-green-300">
              <li>FSSAI • APEDA • GST</li>
              <li>ONDC Network Partner</li>
              <li>UPI / Escrow Payments</li>
              <li>Aadhaar KYC Verified</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-green-700 mt-8 pt-6 text-center text-xs text-green-400">
          © 2026 Namma Uzhavu · {lang === 'en' ? 'All rights reserved.' : 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'}
        </div>
      </div>
    </footer>
  );
}
