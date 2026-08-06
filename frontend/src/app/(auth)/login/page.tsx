"use client";

import Link from 'next/link';
import { Shield, Key } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

export default function Login() {
  const [clearanceId, setClearanceId] = useState('');
  const [passcode, setPasscode] = useState('');
  const login = useAuthStore((state) => state.login);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (clearanceId && passcode) {
      // Mock authentication
      login({
        id: '123',
        email: `${clearanceId}@resqverse.ai`,
        name: clearanceId,
        role: 'authority'
      });
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-96 bg-blue-600/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>

      <div className="glass-panel p-8 md:p-12 rounded-3xl max-w-md w-full relative z-10 border-t-4 border-t-blue-500">
        <div className="flex justify-center mb-6">
          <div className="bg-slate-900/80 p-4 rounded-full border border-slate-700/50 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
            <Shield size={40} className="text-blue-400" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-2 text-white">Authority Access</h1>
        <p className="text-center text-slate-400 mb-8 font-light text-sm">Authenticate to enter the Command Center</p>
        
        <form className="space-y-5" onSubmit={handleLogin}>
          <div>
            <label className="block text-xs font-bold tracking-widest text-slate-500 uppercase mb-2">Clearance ID</label>
            <input 
              type="text" 
              value={clearanceId}
              onChange={(e) => setClearanceId(e.target.value)}
              className="w-full bg-slate-950/50 border-slate-700 rounded-lg border p-3.5 text-white focus:ring-blue-500 focus:border-blue-500 transition shadow-inner"
              placeholder="Enter your commander ID"
            />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest text-slate-500 uppercase mb-2">Passcode</label>
            <div className="relative">
              <input 
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full bg-slate-950/50 border-slate-700 rounded-lg border p-3.5 pl-10 text-white focus:ring-blue-500 focus:border-blue-500 transition shadow-inner"
                placeholder="••••••••"
              />
              <Key size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            </div>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-lg font-bold tracking-wide transition shadow-[0_0_15px_rgba(37,99,235,0.4)] mt-4">
            INITIATE SECURE HANDSHAKE
          </button>
        </form>

        <div className="mt-8 text-center">
          <Link href="/" className="text-slate-500 hover:text-slate-300 transition-colors text-sm font-medium flex items-center justify-center gap-2">
            Return to Public Network
          </Link>
        </div>
      </div>
    </div>
  );
}
