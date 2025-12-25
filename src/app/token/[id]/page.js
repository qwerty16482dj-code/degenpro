'use client';

import { useParams } from 'next/navigation';
import { Activity, ShieldCheck, TrendingUp, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TokenPage() {
  const { id } = useParams();

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Навигация назад */}
      <Link href="/" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Back to Terminal
      </Link>

      <div className="grid grid-cols-12 gap-8">
        {/* LEFT: CHART & STATS */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="glass-card rounded-3xl p-2 h-[500px] overflow-hidden">
            {/* Интеграция реального графика через iframe DEX Screener */}
            <iframe 
              src={`https://dexscreener.com/solana/${id}?embed=1&theme=dark&trades=0&info=0`}
              className="w-full h-full rounded-2xl"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Market Cap" value="$1.2M" change="+12.4%" />
            <StatCard label="Liquidity" value="$145K" change="Locked" />
            <StatCard label="24h Volume" value="$4.8M" change="+5.2%" />
          </div>
        </div>

        {/* RIGHT: SECURITY & ACTIONS */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="glass-card rounded-3xl p-6 border-accent-emerald/20">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <ShieldCheck className="text-accent-emerald" />
              Security Audit
            </h3>
            <div className="space-y-4">
              <SecurityItem label="HoneyPot Check" status="Passed" color="text-accent-emerald" />
              <SecurityItem label="Mint Function" status="Disabled" color="text-accent-emerald" />
              <SecurityItem label="Top 10 Holders" status="12.5%" color="text-accent-emerald" />
              <SecurityItem label="LP Burned" status="Yes (99%)" color="text-accent-emerald" />
            </div>
          </div>

          <button className="w-full bg-accent-emerald text-black font-extrabold py-4 rounded-2xl hover:scale-[1.02] transition-transform shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            QUICK SWAP (JUPITER)
          </button>
        </div>
      </div>
    </div>
  );
}

// Вспомогательные компоненты для чистоты кода
function StatCard({ label, value, change }) {
  return (
    <div className="glass-card p-5 rounded-2xl">
      <p className="text-xs font-bold text-white/30 uppercase mb-2">{label}</p>
      <div className="text-xl font-bold">{value}</div>
      <div className="text-[10px] text-accent-emerald font-bold mt-1 uppercase tracking-widest">{change}</div>
    </div>
  );
}

function SecurityItem({ label, status, color }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-white/5">
      <span className="text-sm text-white/60">{label}</span>
      <span className={`text-sm font-bold ${color}`}>{status}</span>
    </div>
  );
}