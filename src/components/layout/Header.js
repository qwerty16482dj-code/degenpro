'use client';

import { useAuth } from '../../context/AuthContext';
import { Wallet, LogOut, Search, Bell, Flame, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Header() {
const { user, signIn, signOut, loading } = useAuth(); // Добавь loading
const router = useRouter();

  // Логика кнопки: если вошел — в профиль, если нет — на логин
  const handleAuthClick = () => {
    if (user) {
      router.push('/profile');
    } else {
      router.push('/login');
    }
  };

  return (
    <header className="h-20 border-b border-white/5 bg-background/50 backdrop-blur-xl sticky top-0 z-40 px-8 flex items-center justify-between">
      
      {/* 1. ПОИСК (Визуальный элемент профи-инструмента) */}
      <div className="relative w-96 hidden md:block">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
        <input 
          type="text" 
          placeholder="Search by token, pair or contract..." 
          className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:border-accent-emerald/40 transition-all placeholder:text-white/20"
        />
      </div>

      {/* 2. ПРАВАЯ ЧАСТЬ: СТАТИСТИКА И ПОЛЬЗОВАТЕЛЬ */}
      <div className="flex items-center gap-6">
        
        {/* Рыночные показатели (делают сайт "дорогим") */}
        <div className="flex items-center gap-5 text-[11px] font-bold text-white/40 border-r border-white/10 pr-6 hidden xl:flex">
          <div className="flex items-center gap-2">
            <Flame size={14} className="text-orange-500" />
            <span className="uppercase tracking-widest">Gas: <span className="text-white">12 Gwei</span></span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-accent-emerald rounded-full animate-pulse"></div>
            <span className="uppercase tracking-widest">Sol: <span className="text-white">$142.65</span></span>
          </div>
        </div>

        {/* Уведомления */}
        <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/40 hover:text-white transition-all hover:bg-white/10">
          <Bell size={18} />
        </button>

        {/* БЛОК АВТОРИЗАЦИИ */}
        {user ? (
          <div className="flex items-center gap-3">
            {/* Кнопка перехода в профиль */}
            <button 
              onClick={handleAuthClick}
              className="flex items-center gap-3 bg-white/5 border border-white/10 pl-2 pr-4 py-1.5 rounded-full hover:bg-white/10 transition-all group"
            >
              <div className="w-8 h-8 bg-accent-emerald rounded-full flex items-center justify-center text-black">
                <User size={16} fill="currentColor" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-[9px] font-black text-accent-emerald uppercase leading-none mb-1">Sniper_Active</p>
                <p className="text-xs font-bold text-white truncate max-w-[80px]">
                  {user.email?.split('@')[0]}
                </p>
              </div>
            </button>

            {/* Быстрый выход */}
            <button 
              onClick={signOut}
              className="p-2.5 rounded-full text-white/20 hover:text-accent-rose transition-colors"
              title="Sign Out"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button 
            onClick={handleAuthClick}
            className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-full font-black text-sm hover:bg-neutral-200 transition-all active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)] uppercase italic tracking-tighter"
          >
            <Wallet size={18} />
            Connect Wallet
          </button>
        )}
      </div>
    </header>
  );
}