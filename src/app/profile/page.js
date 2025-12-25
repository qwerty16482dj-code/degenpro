'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';
import { useSolBalance } from '../../hooks/useSolBalance';
import { Save, Wallet, RefreshCw, ShieldCheck, Mail, User as UserIcon } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const [walletInput, setWalletInput] = useState('');
  const [savedAddress, setSavedAddress] = useState('');
  const { balance, loading: balanceLoading } = useSolBalance(savedAddress);

  // Загружаем данные профиля из Supabase
  useEffect(() => {
    if (user) {
      const loadProfile = async () => {
        const { data, error } = await supabase
          .from('profiles')
          .select('wallet_address')
          .eq('id', user.id)
          .single();
        
        if (data?.wallet_address) {
          setSavedAddress(data.wallet_address);
          setWalletInput(data.wallet_address);
        }
      };
      loadProfile();
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    
    const { error } = await supabase
      .from('profiles')
      .upsert({ 
        id: user.id, 
        wallet_address: walletInput,
        updated_at: new Date()
      });
    
    if (!error) {
      setSavedAddress(walletInput);
      alert("Address_Synchronized");
    } else {
      console.error(error);
      alert("Error_Saving_Address");
    }
  };

  return (
    <div className="max-w-4xl space-y-10 animate-in fade-in duration-700">
      <header>
        <h1 className="text-4xl font-black italic uppercase tracking-tighter">System_Operator</h1>
        <p className="text-white/40 mt-1 font-medium italic">Status: <span className="text-accent-emerald uppercase">Active_Sniper</span></p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* КАРТОЧКА БАЛАНСА */}
        <div className="glass-card p-8 rounded-[40px] border-accent-emerald/20 bg-accent-emerald/[0.02] flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-8">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Live_Vault_Balance</p>
              {balanceLoading && <RefreshCw size={14} className="animate-spin text-accent-emerald" />}
            </div>
            <h2 className="text-6xl font-black italic tracking-tighter text-white">
              {balance.toFixed(3)}<span className="text-xl ml-2 text-accent-emerald">SOL</span>
            </h2>
            <p className="text-xl font-bold text-white/20 tracking-tight mt-1">
              ≈ ${(balance * 142.65).toFixed(2)} USD
            </p>
          </div>
          <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase text-accent-emerald/60 tracking-widest">
            <ShieldCheck size={14} /> Encrypted_Connection_Stable
          </div>
        </div>

        {/* НАСТРОЙКИ */}
        <div className="glass-card p-8 rounded-[40px] border-white/5 space-y-8">
          <div className="space-y-4">
            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Identity_Config</p>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="w-10 h-10 bg-accent-emerald/10 rounded-xl flex items-center justify-center text-accent-emerald">
                <UserIcon size={20} />
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-white truncate">{user?.email}</p>
                <p className="text-[9px] text-white/40 uppercase font-black">Operator_ID</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Wallet_Link</p>
            <div className="space-y-3">
              <input 
                type="text" 
                value={walletInput}
                onChange={(e) => setWalletInput(e.target.value)}
                placeholder="Enter Solana Wallet Address..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-mono text-white/80 focus:outline-none focus:border-accent-emerald/40 transition-all"
              />
              <button 
                onClick={handleSave}
                className="w-full bg-white text-black py-4 rounded-2xl font-black italic uppercase text-xs hover:bg-accent-emerald transition-all flex items-center justify-center gap-2"
              >
                <Save size={16} /> Update_Database
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}