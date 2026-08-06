"use client";

import { useEffect, useState } from 'react';
import { getResources, getDashboardStats, getIncidents } from '@/services/api';
import { Shield, Activity, Users, Building2, Home, AlertTriangle, RefreshCw, Anchor, Ambulance, Flame } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';

const typeIcon: Record<string, React.ElementType> = { Boat: Anchor, Ambulance: Ambulance, FireTruck: Flame, RescueTeam: Users };
const typeColor: Record<string, string> = { Boat: 'text-blue-400', Ambulance: 'text-green-400', FireTruck: 'text-orange-400', RescueTeam: 'text-purple-400' };

export default function AdminPanel() {
  const [stats, setStats] = useState<any>(null);
  const [resources, setResources] = useState<any[]>([]);
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [s, r, i] = await Promise.all([getDashboardStats(), getResources(), getIncidents()]);
      setStats(s); setResources(r); setIncidents(i);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass-panel border-b-0 text-white p-4 px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Shield size={26} className="text-purple-400" />
          <h1 className="text-xl font-bold tracking-wider">ADMIN <span className="font-light text-slate-400">PANEL</span></h1>
        </div>
        <button onClick={loadAll} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition glass-panel px-3 py-2 rounded-lg">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </header>

      <main className="flex-1 p-6 space-y-8">
        {/* Stat Cards */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon={AlertTriangle} label="Total Incidents" value={stats.incidents.total} color="red" />
            <StatCard icon={Activity} label="Resolved" value={stats.incidents.resolved} color="green" />
            <StatCard icon={Users} label="Resources Available" value={stats.resources.available} color="blue" />
            <StatCard icon={Building2} label="Hospitals Near Capacity" value={stats.hospitals_near_capacity} color="purple" />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Resources Table */}
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-700/50">
              <h2 className="text-lg font-bold">Resource Fleet</h2>
              <p className="text-xs text-slate-400 mt-1">{resources.filter(r=>r.status==='Available').length} of {resources.length} available</p>
            </div>
            <div className="divide-y divide-slate-700/30">
              {resources.map((r) => {
                const Icon = typeIcon[r.type] || Users;
                const color = typeColor[r.type] || 'text-slate-400';
                return (
                  <div key={r.id} className="flex items-center gap-3 p-4 hover:bg-slate-800/30 transition">
                    <Icon size={20} className={color} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-white truncate">{r.name}</p>
                      <p className="text-xs text-slate-500">{r.type} · {r.location_name || '—'}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${r.status === 'Available' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}`}>
                      {r.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Incident Log */}
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-700/50">
              <h2 className="text-lg font-bold">Incident Log</h2>
              <p className="text-xs text-slate-400 mt-1">{incidents.length} total incidents</p>
            </div>
            <div className="divide-y divide-slate-700/30 overflow-y-auto max-h-[450px]">
              {incidents.map((i) => (
                <div key={i.id} className="p-4 hover:bg-slate-800/30 transition">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-mono text-slate-500">#{i.id.split('-')[0].toUpperCase()}</span>
                    <div className="flex gap-2">
                      <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${i.priority_level === 'Critical' ? 'bg-red-500/20 text-red-400' : 'bg-slate-700 text-slate-300'}`}>{i.priority_level}</span>
                      <span className="text-xs bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">{i.status}</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 truncate">"{i.description}"</p>
                  <p className="text-xs text-slate-600 mt-1">{new Date(i.created_at).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
