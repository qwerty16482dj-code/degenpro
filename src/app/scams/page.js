'use client';

import { useTokenStore } from '../../store/useTokenStore';
import { calculateRisk } from '../../lib/utils';
import { 
  ShieldAlert, 
  Skull, 
  AlertTriangle, 
  ExternalLink, 
  Info,
  ZapOff
} from 'lucide-react';

export default function ScamWallPage() {
  const { tokens } = useTokenStore();

  // Фильтруем токены, оставляя только опасные
  const scamTokens = tokens.filter(token => {
    const risk = calculateRisk(token);
    return risk.level === 'EXTREME' || risk.level === 'HIGH';
  });

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-accent-rose/20 p-2 rounded-xl border border-accent-rose/30 shadow-[0_0_20px_rgba(244,63,94,0.2)]">
            <ShieldAlert className="text-accent-rose" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter italic uppercase text-white">Scam_Wall</h1>
            <p className="text-xs text-accent-rose font-bold uppercase tracking-widest animate-pulse">Threat Detection: ACTIVE</p>
          </div>
        </div>
        
        <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-3 border-accent-rose/20 bg-accent-rose/5">
          <Skull className="text-accent-rose" size={16} />
          <span className="text-[10px] font-black uppercase tracking-widest text-accent-rose">
            Detected: {scamTokens.length} Threats
          </span>
        </div>
      </div>

      {/* WARNING BANNER */}
      <div className="p-6 bg-accent-rose/10 border border-accent-rose/20 rounded-[32px] flex items-center gap-6">
        <div className="w-14 h-14 rounded-2xl bg-accent-rose flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(244,63,94,0.4)]">
          <AlertTriangle size={28} className="text-black" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-black text-white uppercase italic tracking-tight">Security_Protocol_Alpha</p>
          <p className="text-xs font-medium text-accent-rose/80 leading-relaxed uppercase">
            Нижеуказанные контракты содержат критические уязвимости. 
            Попытка покупки может привести к <span className="font-black underline italic">полной потере SOL</span>.
          </p>
        </div>
      </div>

      {/* SCAM LIST */}
      <div className="grid grid-cols-1 gap-4">
        {scamTokens.length > 0 ? scamTokens.map((token) => {
          const risk = calculateRisk(token);
          
          return (
            <div key={token.pairAddress} className="glass-card p-6 rounded-[28px] border-accent-rose/10 hover:border-accent-rose/30 transition-all group overflow-hidden relative">
              {/* Фоновый эффект опасности */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-rose/5 blur-[60px] -z-10 group-hover:bg-accent-rose/10 transition-all"></div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center grayscale group-hover:grayscale-0 transition-all border border-white/5">
                      {token.icon ? (
                        <img src={token.icon} className="w-full h-full rounded-2xl object-cover" alt="" />
                      ) : (
                        <ZapOff size={24} className="text-white/10" />
                      )}
                    </div>
                    <div className="absolute -bottom-1 -right-1 p-1 bg-accent-rose rounded-full border-4 border-[#050505]">
                      <Skull size={10} className="text-white" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-1.5">
                      <h3 className="font-black text-xl italic text-white/60 tracking-tighter uppercase">{token.symbol || 'DANGER_TOKEN'}</h3>
                      <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-accent-rose/20 text-accent-rose border border-accent-rose/30 uppercase italic">
                        {risk.label}
                      </span>
                    </div>
                    <code className="text-[10px] text-accent-rose/40 font-mono tracking-tighter">{token.pairAddress}</code>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-right hidden md:block">
                    <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-2">Failure_Reason</p>
                    <div className="flex gap-2">
                      <span className="text-[10px] text-accent-rose font-bold uppercase py-1 px-3 bg-accent-rose/5 rounded-lg border border-accent-rose/10">Honeypot_Risk</span>
                      <span className="text-[10px] text-accent-rose font-bold uppercase py-1 px-3 bg-accent-rose/5 rounded-lg border border-accent-rose/10">Fake_Volume</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => window.open(token.url, '_blank')}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white/20 hover:text-white hover:bg-white/10 transition-all"
                      title="Inspect Contract"
                    >
                      <Info size={20} />
                    </button>
                    <button 
                      onClick={() => window.open(`https://solscan.io/account/${token.pairAddress}`, '_blank')}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white/20 hover:text-accent-rose hover:bg-accent-rose/10 transition-all"
                    >
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        }) : (
          <div className="py-24 text-center glass-card rounded-[40px] border-dashed border-white/5">
            <p className="text-white/10 font-black uppercase tracking-[0.4em] italic text-lg">No immediate scams detected</p>
            <p className="text-[10px] text-white/5 uppercase mt-2 font-bold tracking-widest">Scanning network live...</p>
          </div>
        )}
      </div>
    </div>
  );
}