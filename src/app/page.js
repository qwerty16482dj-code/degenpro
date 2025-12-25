'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useTokenStore } from '../store/useTokenStore';
import { fetchLatestTokens } from '../services/dexScreener';
import { calculateRisk } from '../lib/utils';
import { 
  Zap, 
  Activity, 
  ExternalLink, 
  ShieldCheck, 
  ShieldAlert, 
  Star, 
  Eye,
  TrendingUp
} from 'lucide-react';
import { useWatchlist } from '../hooks/useWatchlist';
import { useAuth } from '../context/AuthContext';
// Импортируем функцию открытия свопа
import { openSwap } from '../lib/jupiter';

export default function Home() {
  const { tokens, setTokens } = useTokenStore();
  const { user } = useAuth();
  const { toggleWatchlist, watchlist } = useWatchlist();

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchLatestTokens();
      setTokens(data);
    };
    loadData();
    const interval = setInterval(loadData, 10000); 
    return () => clearInterval(interval);
  }, [setTokens]);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      
      {/* ВЕРХНЯЯ ПАНЕЛЬ */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-accent-emerald/20 p-2 rounded-xl border border-accent-emerald/30">
            <Activity className="text-accent-emerald" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter italic uppercase text-white">Live_Signals</h1>
            <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Real-time Solana stream</p>
          </div>
        </div>
        
        <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-3 border-white/5">
          <div className="w-2 h-2 bg-accent-emerald rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Network Healthy</span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        
        {/* ЛЕВАЯ КОЛОНКА: ФИД */}
        <div className="col-span-12 lg:col-span-8 space-y-4">
          {tokens.map((token) => {
            const risk = calculateRisk(token);
            const isSafe = risk.level !== 'EXTREME';
            const isInWatchlist = watchlist.includes(token.pairAddress);

            return (
              <div 
                key={token.pairAddress} 
                className="glass-card rounded-[28px] p-5 flex items-center justify-between group hover:border-white/20 transition-all duration-500"
              >
                <div className="flex items-center gap-6">
                  <div className="relative">
                    {token.icon ? (
                      <img src={token.icon} alt="token" className="w-16 h-16 rounded-2xl border border-white/10 object-cover" />
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-dashed border-white/20 flex items-center justify-center text-white/20">
                        <Zap size={24} />
                      </div>
                    )}
                    <div className={`absolute -bottom-1 -right-1 p-1.5 rounded-full border-4 border-[#050505] ${isSafe ? 'bg-accent-emerald' : 'bg-accent-rose'}`}>
                      {isSafe ? <ShieldCheck size={12} className="text-black" /> : <ShieldAlert size={12} className="text-white" />}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-1.5">
                      <h3 className="font-black text-xl tracking-tight uppercase italic text-white">{token.symbol || 'TOKEN'}</h3>
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border uppercase tracking-tighter ${isSafe ? 'border-accent-emerald/30 text-accent-emerald bg-accent-emerald/5' : 'border-accent-rose/30 text-accent-rose bg-accent-rose/5'}`}>
                        {risk.label}
                      </span>
                    </div>
                    <p className="text-sm text-white/40 font-mono tracking-tight">
                      {token.pairAddress.slice(0, 4)}...{token.pairAddress.slice(-4)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* КНОПКА QUICK BUY (JUPITER) */}
                  <button 
                    onClick={() => openSwap(token.pairAddress)}
                    className="px-5 py-3 bg-accent-emerald text-black rounded-2xl font-black italic uppercase text-[10px] hover:scale-[1.05] active:scale-95 transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                  >
                    Quick_Buy
                  </button>

                  {/* КНОПКА WATCHLIST */}
                  <button 
                    onClick={() => toggleWatchlist(token)}
                    className={`p-3.5 rounded-2xl border transition-all active:scale-90 ${
                      isInWatchlist 
                        ? 'bg-yellow-400/10 border-yellow-400/40 text-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.15)]' 
                        : 'bg-white/5 border-white/10 text-white/20 hover:text-white/60 hover:border-white/20'
                    }`}
                    title={isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
                  >
                    <Star 
                      size={20} 
                      fill={isInWatchlist ? "currentColor" : "none"} 
                      className={isInWatchlist ? "animate-pulse" : ""}
                    />
                  </button>

                  <Link 
                    href={`/token/${token.pairAddress}`}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-white/20 hover:text-accent-emerald hover:bg-accent-emerald/10 hover:border-accent-emerald/30 transition-all"
                  >
                    <Eye size={20} />
                  </Link>

                  <button 
                    onClick={() => window.open(token.url, '_blank')}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-white/20 hover:bg-white hover:text-black transition-all active:scale-95"
                  >
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ПРАВАЯ КОЛОНКА */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="glass-card rounded-[32px] p-8 border-accent-emerald/20 bg-accent-emerald/[0.02] sticky top-28">
            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-6">Market_Sentiment</p>
            <div className="flex items-end gap-3 mb-6">
              <span className="text-6xl font-black text-accent-emerald tracking-tighter italic">88</span>
              <div className="mb-2">
                <span className="text-accent-emerald font-black uppercase text-xs tracking-widest block">Extreme_Greed</span>
                <span className="text-[10px] text-white/30 uppercase font-bold text-center">Updated now</span>
              </div>
            </div>
            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-0.5">
              <div className="h-full bg-accent-emerald rounded-full shadow-[0_0_20px_rgba(16,185,129,0.6)]" style={{ width: '88%' }}></div>
            </div>
            
            <div className="mt-10 pt-8 border-t border-white/5 space-y-6">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Top_Performers</p>
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[10px] font-bold text-white/40">0{i}</div>
                    <span className="text-sm font-bold text-white/60 tracking-tight font-mono">0x...a42</span>
                  </div>
                  <span className="text-sm font-black text-accent-emerald italic">+$1,420</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}