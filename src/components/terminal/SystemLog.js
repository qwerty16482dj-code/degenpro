// src/components/terminal/SystemLog.js
'use client';
import { useEffect, useState } from 'react';

export default function SystemLog() {
  const [logs, setLogs] = useState(['> INITIALIZING_SYSTEM...', '> SCANNING_MEMPOOL...']);

  useEffect(() => {
    const messages = [
      '> NEW_POOL_DETECTED',
      '> ANALYZING_CONTRACT_SAFETY...',
      '> LIQUIDITY_LOCKED_FOUND',
      '> SOCIAL_PULSE_RISING',
      '> SYSTEM_STABLE_TRADING_ACTIVE'
    ];

    const interval = setInterval(() => {
      setLogs(prev => [...prev, messages[Math.floor(Math.random() * messages.length)]].slice(-10));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-mono text-[10px] text-[#00FF41] space-y-1">
      {logs.map((log, i) => (
        <p key={i} className={i === logs.length - 1 ? 'animate-pulse' : ''}>{log}</p>
      ))}
    </div>
  );
}