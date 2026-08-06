import Link from 'next/link';
import { ShieldAlert, Activity, Home, Building2, ChevronRight, Shield } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      
      {/* Decorative blurred background shapes */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="text-center mb-16 z-10">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-panel text-sm font-medium text-blue-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
          Live Tactical Network Active
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 neon-text-blue text-white">
          ResQVerse <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">AI</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light">
          Next-generation intelligent disaster response and resource coordination. Unifying citizens, commanders, and relief ops.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full z-10">
        
        <Link href="/citizen" className="glass-card glass-card-hover p-8 group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110">
            <ShieldAlert size={120} />
          </div>
          <ShieldAlert className="text-blue-400 mb-4" size={32} />
          <h2 className="text-2xl font-bold text-slate-100 mb-2 flex items-center gap-2">
            Citizen Portal <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" size={20} />
          </h2>
          <p className="text-slate-400 text-sm">
            Report emergencies instantly with precise GPS tracking and AI-powered priority routing.
          </p>
        </Link>
        
        <Link href="/authority" className="glass-card glass-card-hover p-8 group relative overflow-hidden border-t-red-500/30">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 text-red-500">
            <Activity size={120} />
          </div>
          <Activity className="text-red-400 mb-4" size={32} />
          <h2 className="text-2xl font-bold text-slate-100 mb-2 flex items-center gap-2">
            Command Center <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400" size={20} />
          </h2>
          <p className="text-slate-400 text-sm">
            Tactical live map and AI-prioritized incident feeds for disaster response authorities.
          </p>
        </Link>

        <Link href="/hospital" className="glass-card glass-card-hover p-8 group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 text-green-500">
            <Building2 size={120} />
          </div>
          <Building2 className="text-green-400 mb-4" size={32} />
          <h2 className="text-2xl font-bold text-slate-100 mb-2 flex items-center gap-2">
            Hospitals <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity text-green-400" size={20} />
          </h2>
          <p className="text-slate-400 text-sm">
            Live synchronization of critical bed capacity and trauma resources.
          </p>
        </Link>

        <Link href="/shelter" className="glass-card glass-card-hover p-8 group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 text-purple-500">
            <Home size={120} />
          </div>
          <Home className="text-purple-400 mb-4" size={32} />
          <h2 className="text-2xl font-bold text-slate-100 mb-2 flex items-center gap-2">
            Shelters <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" size={20} />
          </h2>
          <p className="text-slate-400 text-sm">
            Manage real-time evacuee intake and supply inventory tracking.
          </p>
        </Link>

        <Link href="/admin" className="glass-card glass-card-hover p-8 group relative overflow-hidden md:col-span-2">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 text-purple-500">
            <Shield size={120} />
          </div>
          <Shield className="text-purple-400 mb-4" size={32} />
          <h2 className="text-2xl font-bold text-slate-100 mb-2 flex items-center gap-2">
            Admin Panel <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" size={20} />
          </h2>
          <p className="text-slate-400 text-sm">
            System-wide audit logs, resource fleet management, and incident reporting dashboard.
          </p>
        </Link>
      </div>

      <div className="mt-16 z-10 flex items-center gap-6">
        <Link href="/login" className="text-slate-400 hover:text-slate-200 transition-colors text-sm font-medium">
          Secure Authority Login
        </Link>
        <span className="text-slate-700">·</span>
        <Link href="/admin" className="text-slate-400 hover:text-slate-200 transition-colors text-sm font-medium">
          Admin Panel
        </Link>
      </div>
    </div>
  );
}
