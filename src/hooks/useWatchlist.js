'use client';

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export const useWatchlist = () => {
  const { user } = useAuth();
  const [watchlist, setWatchlist] = useState([]); // Список адресов монет в избранном

  // Загрузка списка избранного
  const fetchWatchlist = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase
      .from('watchlist')
      .select('token_address')
      .eq('user_id', user.id);
    
    if (data) setWatchlist(data.map(item => item.token_address));
  }, [user]);

  useEffect(() => {
    fetchWatchlist();
  }, [fetchWatchlist]);

  const toggleWatchlist = async (token) => {
    if (!user) return alert('Connect wallet first!');

    const isExisting = watchlist.includes(token.pairAddress);

    if (isExisting) {
      // Удаляем
      const { error } = await supabase
        .from('watchlist')
        .delete()
        .eq('user_id', user.id)
        .eq('token_address', token.pairAddress);
      
      if (!error) setWatchlist(prev => prev.filter(addr => addr !== token.pairAddress));
    } else {
      // Добавляем
      const { error } = await supabase
        .from('watchlist')
        .insert([{
          user_id: user.id,
          token_address: token.pairAddress,
          symbol: token.symbol,
          icon_url: token.icon
        }]);
      
      if (!error) setWatchlist(prev => [...prev, token.pairAddress]);
    }
  };

  return { toggleWatchlist, watchlist };
};