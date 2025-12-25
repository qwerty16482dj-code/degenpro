'use client';

import { useState, useEffect } from 'react';
import { Connection, PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js';

export const useSolBalance = (address) => {
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Валидация адреса Solana (обычно 32-44 символа)
    if (!address || address.length < 32) {
      setBalance(0);
      return;
    }

    const fetchBalance = async () => {
      setLoading(true);
      try {
        const connection = new Connection("https://api.mainnet-beta.solana.com", "confirmed");
        const pubKey = new PublicKey(address);
        const amount = await connection.getBalance(pubKey);
        
        // Конвертация из Лампортов в SOL
        setBalance(amount / LAMPORTS_PER_SOL);
      } catch (e) {
        console.error("Ошибка при получении баланса:", e);
        setBalance(0);
      } finally {
        setLoading(false);
      }
    };

    fetchBalance();
    // Обновляем баланс каждые 30 секунд
    const id = setInterval(fetchBalance, 30000);
    return () => clearInterval(id);
  }, [address]);

  return { balance, loading };
};