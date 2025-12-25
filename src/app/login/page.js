'use client';

import { useAuth } from '../../context/AuthContext';
import { Zap, Chrome, Github } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const { user, signIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.push('/profile'); // Если вошел — кидаем в профиль
  }, [user, router]);

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="glass-card w-full max-w-md rounded-[40px] p-10 border-white/10 relative overflow-hidden">
        {/* Декор-свечение */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-accent-emerald/20 blur-[80px] rounded-full"></div>
        
        <div className="text-center mb-10 relative z-10">
          <div className="w-16 h-16 bg-accent-emerald rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            <Zap size={32} className="text-black fill-current" />
          </div>
          <h1 className="text-3xl font-black tracking-tighter italic uppercase">Join_DegenPro</h1>
          <p className="text-white/40 text-sm mt-2">Connect your identity to start sniping</p>
        </div>

        <div className="space-y-4 relative z-10">
          <button 
            onClick={signIn}
            className="w-full flex items-center justify-center gap-4 bg-white text-black py-4 rounded-2xl font-bold hover:bg-neutral-200 transition-all active:scale-95"
          >
            <Chrome size={20} />
            Continue with Google
          </button>
          <button className="w-full flex items-center justify-center gap-4 bg-white/5 border border-white/10 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all opacity-50 cursor-not-allowed">
            <Github size={20} />
            GitHub (Soon)
          </button>
        </div>

        <p className="text-[10px] text-center mt-10 text-white/20 uppercase tracking-[0.2em] font-bold">
          System_Secure_Authorized
        </p>
      </div>
    </div>
  );
}