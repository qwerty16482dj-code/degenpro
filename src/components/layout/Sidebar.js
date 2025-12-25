'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
// Оставил только один импорт для Settings
import { 
  LayoutDashboard, 
  Activity, 
  BarChart3, 
  ShieldAlert, 
  Settings, 
  Star, 
  User 
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Terminal', href: '/' },
  { icon: Star, label: 'Watchlist', href: '/dashboard' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: ShieldAlert, label: 'Scam Wall', href: '/scams' },
  { icon: User, label: 'Profile', href: '/profile' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 lg:w-64 border-r border-white/5 bg-background flex flex-col z-50 transition-all duration-300">
      
      {/* LOGO SECTION */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-9 h-9 bg-accent-emerald rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          <Activity size={20} className="text-black" />
        </div>
        <span className="hidden lg:block font-black text-xl tracking-tighter italic text-white">
          DEGEN<span className="text-accent-emerald">PRO</span>
        </span>
      </div>

      {/* NAVIGATION SECTION */}
      <nav className="flex-1 px-4 space-y-1.5 mt-6">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group relative ${
                isActive 
                  ? 'bg-accent-emerald/10 text-accent-emerald' 
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={22} className={isActive ? 'text-accent-emerald' : 'group-hover:text-white transition-colors'} />
              <span className="hidden lg:block font-bold text-sm uppercase tracking-tight">{item.label}</span>
              
              {/* Активный индикатор (полоска слева) */}
              {isActive && (
                <div className="absolute left-0 w-1 h-6 bg-accent-emerald rounded-r-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* SETTINGS SECTION (Converted to Link) */}
      <div className="p-4 border-t border-white/5">
        <Link 
          href="/settings"
          className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group ${
            pathname === '/settings' 
              ? 'bg-white/10 text-white' 
              : 'text-white/40 hover:text-white hover:bg-white/5'
          }`}
        >
          <Settings size={22} className={pathname === '/settings' ? 'text-white' : 'group-hover:rotate-45 transition-transform duration-500'} />
          <span className="hidden lg:block font-bold text-sm uppercase tracking-tight">Settings</span>
        </Link>
      </div>
    </aside>
  );
}