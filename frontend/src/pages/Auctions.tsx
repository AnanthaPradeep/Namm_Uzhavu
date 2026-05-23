import { useState, useEffect } from 'react';
import { Timer, Users, TrendingUp, MapPin, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../lib/translations';
import { mockAuctions, type Auction } from '../lib/mockData';

function useCountdown(endsAt: string) {
  const calc = () => {
    const diff = new Date(endsAt).getTime() - Date.now();
    if (diff <= 0) return { h: 0, m: 0, s: 0 };
    return { h: Math.floor(diff / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  });
  return time;
}

function AuctionCard({ auction }: { auction: Auction }) {
  const { lang, user } = useApp();
  const [bid, setBid] = useState('');
  const [currentBid, setCurrentBid] = useState(auction.currentBid);
  const [bidCount, setBidCount] = useState(auction.bidders);
  const [bidMsg, setBidMsg] = useState('');
  const timer = useCountdown(auction.endsAt);
  const name = lang === 'ta' ? auction.product.nameTa : auction.product.name;

  function placeBid() {
    const amount = parseFloat(bid);
    if (!bid || isNaN(amount) || amount <= currentBid) {
      setBidMsg(lang === 'en' ? `Bid must be > ₹${currentBid}` : `ஏலம் ₹${currentBid}-ஐ விட அதிகமாக இருக்க வேண்டும்`);
      return;
    }
    setCurrentBid(amount);
    setBidCount(b => b + 1);
    setBid('');
    setBidMsg(lang === 'en' ? '✓ Bid placed successfully!' : '✓ ஏலம் வெற்றிகரமாக வைக்கப்பட்டது!');
    setTimeout(() => setBidMsg(''), 3000);
  }

  return (
    <div className={`bg-white rounded-2xl border shadow-sm overflow-hidden ${auction.isLive ? 'border-green-200' : 'border-gray-100 opacity-80'}`}>
      <div className="relative">
        <img src={auction.product.image} alt={name} className="w-full h-40 object-cover"
          onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80'; }} />
        <div className="absolute top-2 left-2">
          {auction.isLive ? (
            <span className="flex items-center gap-1.5 bg-red-600 text-white text-xs px-3 py-1 rounded-full font-bold">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              {t(lang, 'liveTag')}
            </span>
          ) : (
            <span className="flex items-center gap-1.5 bg-gray-500 text-white text-xs px-3 py-1 rounded-full font-medium">
              <CheckCircle className="w-3 h-3" /> {t(lang, 'auctionEnded')}
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-gray-900 text-lg mb-1">{name}</h3>
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
          <MapPin className="w-3 h-3" />
          {auction.product.district}, {auction.product.state} · {auction.product.availableKg.toLocaleString()} kg
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400 mb-0.5">{t(lang, 'startingBid')}</div>
            <div className="text-sm font-semibold text-gray-600">₹{auction.startingBid}</div>
          </div>
          <div className="bg-green-50 rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400 mb-0.5">{t(lang, 'currentBid')}</div>
            <div className="text-base font-bold text-green-700">₹{currentBid}</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-400 mb-0.5">
              <Users className="w-3 h-3" /> {t(lang, 'totalBidders')}
            </div>
            <div className="text-sm font-semibold text-gray-600">{bidCount}</div>
          </div>
        </div>

        {auction.isLive ? (
          <>
            <div className="flex items-center gap-1.5 text-sm text-orange-600 font-medium mb-4">
              <Timer className="w-4 h-4" />
              {String(timer.h).padStart(2, '0')}:{String(timer.m).padStart(2, '0')}:{String(timer.s).padStart(2, '0')}
              <span className="text-xs text-gray-400 font-normal ml-1">{t(lang, 'timeLeft')}</span>
            </div>
            {user ? (
              <div className="flex gap-2">
                <input
                  type="number"
                  value={bid}
                  onChange={e => setBid(e.target.value)}
                  placeholder={`> ₹${currentBid}`}
                  className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button onClick={placeBid}
                  className="px-5 py-2.5 bg-green-700 text-white text-sm font-semibold rounded-xl hover:bg-green-800 transition-colors flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> {t(lang, 'placeBid')}
                </button>
              </div>
            ) : (
              <a href="/login" className="block text-center py-2.5 text-sm font-medium text-green-700 border border-green-700 rounded-xl hover:bg-green-50">
                {lang === 'en' ? 'Login to Bid' : 'ஏலம் வைக்க உள்நுழையுங்கள்'}
              </a>
            )}
            {bidMsg && <p className="text-xs text-green-600 mt-2">{bidMsg}</p>}
          </>
        ) : (
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-xs text-gray-500">{t(lang, 'winner')}: <span className="font-semibold text-gray-800">{auction.winner}</span></p>
            <p className="text-sm font-bold text-gray-800 mt-1">₹{currentBid} / kg</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Auctions() {
  const { lang } = useApp();
  const live = mockAuctions.filter(a => a.isLive);
  const ended = mockAuctions.filter(a => !a.isLive);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{t(lang, 'auctionsTitle')}</h1>
      <p className="text-sm text-gray-500 mb-8">
        {lang === 'en' ? 'Bid in real-time on fresh farm lots. Secure escrow holds your payment.' : 'நேரடியாக ஏலத்தில் கலந்துகொள். உங்கள் பணம் escrow-ல் பாதுகாப்பாக வைக்கப்படும்.'}
      </p>

      {live.length > 0 && (
        <>
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            {lang === 'en' ? 'Live Auctions' : 'நேரடி ஏலங்கள்'} ({live.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {live.map(a => <AuctionCard key={a.id} auction={a} />)}
          </div>
        </>
      )}

      {ended.length > 0 && (
        <>
          <h2 className="text-lg font-semibold text-gray-500 mb-4">{lang === 'en' ? 'Recently Ended' : 'சமீபத்தில் முடிந்தவை'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ended.map(a => <AuctionCard key={a.id} auction={a} />)}
          </div>
        </>
      )}
    </div>
  );
}
