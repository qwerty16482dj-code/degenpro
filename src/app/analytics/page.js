'use client';

import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Globe, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-accent-emerald/20 p-2 rounded-xl border border-accent-emerald/30">
              <BarChart3 className="text-accent-emerald" size={24} />
            </div>
            <h1 className="text-4xl font-black italic tracking-tighter uppercase">Market_Analytics</h1>
          </div>
          <p className="text-white/40 font-medium ml-1">Deep dive into Solana ecosystem liquidity and trends</p>
        </div>
        
        <div className="flex gap-2">
          <div className="glass-card px-4 py-2 rounded-xl border-white/5 flex items-center gap-2">
            <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Global Vol 24h:</span>
            <span className="text-sm font-bold text-accent-emerald">$4.2B</span>
          </div>
        </div>
      </div>

      {/* TOP ROW: HEATMAP & MARKET PULSE */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* HEATMAP WIDGET */}
        <div className="col-span-12 lg:col-span-8 glass-card rounded-[40px] p-8 border-white/5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black italic uppercase tracking-tight flex items-center gap-2">
              <Globe size={20} className="text-accent-emerald" /> Sector_Heatmap
            </h3>
            <div className="flex gap-2 text-[10px] font-bold uppercase tracking-widest">
              <span className="px-3 py-1 bg-accent-emerald/10 text-accent-emerald rounded-full border border-accent-emerald/20">Active</span>
              <span className="px-3 py-1 bg-white/5 text-white/40 rounded-full border border-white/5">24h View</span>
            </div>
          </div>

          {/* Визуальная имитация тепловой карты */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[300px]">
            <HeatmapBlock label="AI_MEMES" change="+24.5%" size="col-span-2 row-span-2" color="bg-accent-emerald" />
            <HeatmapBlock label="CATS" change="+12.2%" size="col-span-1 row-span-1" color="bg-accent-emerald/60" />
            <HeatmapBlock label="DOGS" change="-5.4%" size="col-span-1 row-span-2" color="bg-accent-rose/40" />
            <HeatmapBlock label="DEPIN" change="+8.1%" size="col-span-1 row-span-1" color="bg-accent-emerald/40" />
            <HeatmapBlock label="POLITI-FI" change="-18.9%" size="col-span-1 row-span-1" color="bg-accent-rose" />
          </div>
        </div>

        {/* TRENDING SECTORS */}
        <div className="col-span-12 lg:col-span-4 glass-card rounded-[40px] p-8 border-white/5 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-black italic uppercase tracking-tight mb-8 flex items-center gap-2">
              <TrendingUp size={20} className="text-accent-emerald" /> Top_Sectors
            </h3>
            <div className="space-y-6">
              <SectorProgress label="Artificial Intelligence" val={82} color="bg-accent-emerald" />
              <SectorProgress label="Meme Culture" val={65} color="bg-accent-emerald" />
              <SectorProgress label="Gaming / DeF" val={34} color="bg-white/10" />
            </div>
          </div>
          <button className="w-full mt-10 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all">
            Download Full Report
          </button>
        </div>
      </div>

      {/* BOTTOM ROW: VOLUME STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatWidget label="Liquid Supply" val="84.2%" icon={<Zap size={18}/>} />
        <StatWidget label="Avg Trade Size" val="$1,240" icon={<PieChart size={18}/>} />
        <StatWidget label="Smart Money Flow" val="+$24.8M" icon={<TrendingUp size={18}/>} isPositive />
      </div>

    </div>
  );
}

// ВСПОМОГАТЕЛЬНЫЕ КОМПОНЕНТЫ
function HeatmapBlock({ label, change, size, color }) {
  const isPositive = change.startsWith('+');
  return (
    <div className={`${size} ${color} rounded-[24px] p-4 flex flex-col justify-between border border-white/10 group cursor-pointer hover:scale-[0.98] transition-transform shadow-inner`}>
      <span className="text-xs font-black italic tracking-tighter text-black/80">{label}</span>
      <div className="flex items-center gap-1">
        {isPositive ? <ArrowUpRight size={14} className="text-black" /> : <ArrowDownRight size={14} className="text-black" />}
        <span className="text-lg font-black text-black tracking-tighter">{change}</span>
      </div>
    </div>
  );
}

function SectorProgress({ label, val, color }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
        <span className="text-white/40">{label}</span>
        <span className="text-white">{val}%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${val}%` }}></div>
      </div>
    </div>
  );
}

function StatWidget({ label, val, icon, isPositive }) {
  return (
    <div className="glass-card p-6 rounded-[32px] border-white/5 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white/5 rounded-2xl text-white/40">{icon}</div>
        <div>
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{label}</p>
          <p className={`text-xl font-black italic ${isPositive ? 'text-accent-emerald' : 'text-white'}`}>{val}</p>
        </div>
      </div>
    </div>
  );
}