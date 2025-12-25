'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { Trash2, ExternalLink } from 'lucide-react';

export default function WatchlistPage() {
  const [list, setList] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchWatchlist();
  }, [user]);

  async function fetchWatchlist() {
    const { data } = await supabase
      .from('watchlist')
      .select('*')
      .eq('user_id', user.id);
    setList(data || []);
  }

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-black italic tracking-tighter uppercase">My_Watchlist</h1>
      
      <div className="grid gap-4">
        {list.length > 0 ? list.map((item) => (
          <div key={item.id} className="glass-card p-6 rounded-[24px] flex items-center justify-between border-white/5 hover:border-accent-emerald/30 transition-all">
            <div className="flex items-center gap-4">
              <img src={item.icon_url} className="w-12 h-12 rounded-full border border-white/10" alt="" />
              <div>
                <h3 className="font-bold text-lg">{item.symbol}</h3>
                <p className="text-xs text-white/40 font-mono">{item.token_address.slice(0, 6)}...{item.token_address.slice(-4)}</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <a 
                href={`https://dexscreener.com/solana/${item.token_address}`} 
                target="_blank"
                className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              >
                <ExternalLink size={18} />
              </a>
              <button className="p-3 bg-white/5 rounded-xl hover:bg-accent-rose/20 hover:text-accent-rose transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        )) : (
          <div className="py-20 text-center glass-card rounded-[32px] border-dashed border-white/10">
            <p className="text-white/20 font-bold uppercase tracking-widest">Your list is empty</p>
          </div>
        )}
      </div>
    </div>
  );
}