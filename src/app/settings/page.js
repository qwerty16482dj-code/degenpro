'use client';

import { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Sliders, 
  Monitor, 
  Shield, 
  Zap, 
  Bell, 
  Globe,
  Save
} from 'lucide-react';

export default function SettingsPage() {
  const [slippage, setSlippage] = useState('0.5');
  const [priority, setPriority] = useState('Medium');

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <div className="bg-accent-emerald/20 p-2 rounded-xl border border-accent-emerald/30">
          <SettingsIcon className="text-accent-emerald" size={24} />
        </div>
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase">System_Settings</h1>
          <p className="text-white/40 font-medium italic">Configure your terminal preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: TRADING & NODES */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          
          {/* TRADING PREFERENCES */}
          <section className="glass-card rounded-[40px] p-8 border-white/5">
            <h3 className="text-xl font-black italic uppercase tracking-tight flex items-center gap-3 mb-8">
              <Sliders size={20} className="text-accent-emerald" /> Trading_Engine
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Default Slippage (%)</label>
                <div className="flex gap-2">
                  {['0.1', '0.5', '1.0', '5.0'].map((val) => (
                    <button 
                      key={val}
                      onClick={() => setSlippage(val)}
                      className={`flex-1 py-3 rounded-xl font-bold text-xs transition-all ${slippage === val ? 'bg-accent-emerald text-black shadow-[0_0_15px_rgba(16,185,129,0.4)]' : 'bg-white/5 border border-white/10 text-white/40 hover:bg-white/10'}`}
                    >
                      {val}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Priority Fee (SOL)</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent-emerald/40"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="Low">Low (Eco)</option>
                  <option value="Medium">Medium (Fast)</option>
                  <option value="High">High (Turbo)</option>
                </select>
              </div>
            </div>
          </section>

          {/* NETWORK CONFIG */}
          <section className="glass-card rounded-[40px] p-8 border-white/5">
            <h3 className="text-xl font-black italic uppercase tracking-tight flex items-center gap-3 mb-8">
              <Globe size={20} className="text-accent-emerald" /> Network_Gateway
            </h3>
            <div className="space-y-4">
              <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">RPC Endpoint</label>
              <input 
                type="text" 
                placeholder="https://api.mainnet-beta.solana.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-mono focus:outline-none focus:border-accent-emerald/40"
              />
              <p className="text-[10px] text-white/20 italic uppercase tracking-widest font-bold">Use a private RPC for faster sniping performance</p>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: APP & UI */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="glass-card rounded-[40px] p-8 border-white/5 space-y-8">
            <h3 className="text-xl font-black italic uppercase tracking-tight flex items-center gap-3 mb-4">
              <Monitor size={20} className="text-accent-emerald" /> Interface
            </h3>
            
            <ToggleOption label="Sound Alerts" icon={<Bell size={16}/>} active />
            <ToggleOption label="Fast Animations" icon={<Zap size={16}/>} active />
            <ToggleOption label="Hide Scam Tokens" icon={<Shield size={16}/>} />

            <button className="w-full mt-10 py-4 bg-white text-black rounded-2xl font-black italic uppercase text-xs hover:bg-accent-emerald transition-all flex items-center justify-center gap-2 shadow-lg">
              <Save size={16} /> Deploy_Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Мини-компонент переключателя
function ToggleOption({ label, icon, active = false }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
      <div className="flex items-center gap-3">
        <div className="text-white/40">{icon}</div>
        <span className="text-xs font-bold uppercase tracking-widest text-white/60">{label}</span>
      </div>
      <div className={`w-10 h-5 rounded-full relative transition-colors ${active ? 'bg-accent-emerald' : 'bg-white/10'}`}>
        <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${active ? 'left-6' : 'left-1'}`}></div>
      </div>
    </div>
  );
}