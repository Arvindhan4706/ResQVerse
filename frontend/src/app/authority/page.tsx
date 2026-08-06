"use client";

import { useEffect, useState } from 'react';
import { getDashboardStats, getResources } from '@/services/api';
import { useIncidentStore } from '@/store/incidentStore';
import { connectWebSocket } from '@/services/websocket';
import Map, { Marker, NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle, MapPin, Activity, Radio, Users, Zap, Building2, Home } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import IncidentDetailPanel from '@/components/incidents/IncidentDetailPanel';
import ResourceList from '@/components/resources/ResourceList';

export default function AuthorityDashboard() {
  const { incidents, loading, fetchIncidents, selectedIncident, setSelectedIncident } = useIncidentStore();
  const [stats, setStats] = useState<any>(null);
  const [resources, setResources] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'feed' | 'resources'>('feed');

  const loadAll = async () => {
    fetchIncidents();
    try {
      const [s, r] = await Promise.all([getDashboardStats(), getResources()]);
      setStats(s);
      setResources(r);
    } catch {}
  };

  useEffect(() => {
    loadAll();
    connectWebSocket(); // Real-time push; falls back to polling if WS unavailable
    const interval = setInterval(loadAll, 10000); // polling fallback
    return () => clearInterval(interval);
  }, []);

  const getPriorityColor = (level: string) => {
    if (level === 'Critical') return 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]';
    if (level === 'High') return 'bg-orange-500';
    if (level === 'Medium') return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  const getPriorityBorder = (level: string, selected: boolean) => {
    const base = selected ? 'ring-2 ring-blue-400 ' : '';
    if (level === 'Critical') return base + 'border-red-500/50 bg-red-950/20 pulse-border-red';
    if (level === 'High') return base + 'border-orange-500/30 bg-orange-950/10';
    if (level === 'Medium') return base + 'border-yellow-500/20 bg-slate-900/40';
    return base + 'border-slate-700/50 bg-slate-900/40';
  };

  const chartData = [
    { name: 'Critical', count: incidents.filter(i => i.priority_level === 'Critical').length, color: '#ef4444' },
    { name: 'High',     count: incidents.filter(i => i.priority_level === 'High').length,     color: '#f97316' },
    { name: 'Medium',   count: incidents.filter(i => i.priority_level === 'Medium').length,   color: '#eab308' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass-panel border-b-0 text-white p-4 px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Activity size={26} className="text-red-500 animate-pulse" />
          <h1 className="text-xl font-bold tracking-wider">COMMAND <span className="font-light text-slate-400">CENTER</span></h1>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium bg-green-950/50 border border-green-500/30 text-green-400 px-3 py-1.5 rounded-full">
          <Radio size={16} className="animate-pulse" />
          LIVE NETWORK ACTIVE
        </div>
      </header>

      {/* Stat Cards */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 pt-4">
          <StatCard icon={AlertTriangle} label="Critical" value={stats.incidents.critical} color="red" pulse />
          <StatCard icon={Activity} label="In Progress" value={stats.incidents.in_progress} subLabel={`${stats.incidents.pending} pending`} color="orange" />
          <StatCard icon={Users} label="Teams Deployed" value={stats.resources.deployed} subLabel={`${stats.resources.available} available`} color="blue" />
          <StatCard icon={Building2} label="Hospitals Near Capacity" value={stats.hospitals_near_capacity} color="purple" />
        </div>
      )}

      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: Map + Chart */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          
          {/* Map */}
          <div className="glass-panel rounded-2xl h-[420px] relative overflow-hidden flex flex-col p-1">
            <div className="absolute top-4 left-4 z-10 glass-panel px-4 py-2 rounded-lg flex items-center gap-2">
              <MapPin size={18} className="text-blue-400" />
              <span className="font-bold text-sm">Tactical Map</span>
              <span className="text-xs text-slate-400 ml-1">({incidents.filter(i=>i.lat).length} pins)</span>
            </div>
            <div className="flex-1 rounded-xl overflow-hidden border border-slate-700/50">
              <Map
                initialViewState={{ longitude: 0, latitude: 0, zoom: 2 }}
                mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
              >
                <NavigationControl position="bottom-right" />
                {incidents.map((incident) => (
                  incident.lng && incident.lat ? (
                    <Marker
                      key={incident.id}
                      longitude={incident.lng}
                      latitude={incident.lat}
                      anchor="bottom"
                      onClick={() => setSelectedIncident(incident as any)}
                    >
                      <div className={`p-1.5 rounded-full text-white cursor-pointer hover:scale-125 transition-transform ${getPriorityColor(incident.priority_level)}`}>
                        <AlertTriangle size={14} />
                      </div>
                    </Marker>
                  ) : null
                ))}
              </Map>
            </div>
          </div>

          {/* Chart */}
          <div className="glass-panel rounded-2xl p-6 h-[260px]">
            <h2 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-4">Priority Breakdown</h2>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#94a3b8', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} stroke="#64748b" tick={{fill: '#94a3b8', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Bar dataKey="count" radius={[6,6,0,0]} maxBarSize={60}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RIGHT COLUMN: Feed + Resources */}
        <div className="glass-panel rounded-2xl flex flex-col border-t-4 border-t-red-500" style={{height: '714px'}}>
          {/* Tab Header */}
          <div className="flex border-b border-slate-700/50 shrink-0">
            <button
              onClick={() => setActiveTab('feed')}
              className={`flex-1 py-4 text-sm font-bold tracking-wider transition ${activeTab === 'feed' ? 'text-white border-b-2 border-blue-500' : 'text-slate-500 hover:text-slate-300'}`}
            >
              SOS FEED ({incidents.length})
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`flex-1 py-4 text-sm font-bold tracking-wider transition ${activeTab === 'resources' ? 'text-white border-b-2 border-blue-500' : 'text-slate-500 hover:text-slate-300'}`}
            >
              RESOURCES ({resources.filter(r=>r.status==='Available').length} avail)
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {activeTab === 'feed' ? (
              loading ? (
                <div className="flex items-center justify-center h-full">
                  <Activity size={32} className="animate-spin text-slate-600" />
                </div>
              ) : incidents.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-500">
                  <Zap size={48} className="text-slate-700 mb-4" />
                  <p>No active incidents</p>
                </div>
              ) : (
                incidents.map((incident) => (
                  <div
                    key={incident.id}
                    onClick={() => setSelectedIncident(incident as any)}
                    className={`backdrop-blur-md rounded-xl p-4 border cursor-pointer transition-all duration-200 hover:-translate-y-0.5 ${getPriorityBorder(incident.priority_level, selectedIncident?.id === incident.id)}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-xs font-bold px-2 py-1 rounded text-white ${getPriorityColor(incident.priority_level)}`}>
                        {incident.priority_level} · {incident.priority_score}
                      </span>
                      <span className="text-xs text-slate-500 bg-slate-950/50 px-2 py-1 rounded font-mono">
                        {incident.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-200 mb-3 leading-relaxed line-clamp-2">"{incident.description}"</p>
                    <p className="text-xs text-slate-500">{new Date(incident.created_at).toLocaleTimeString()}</p>
                  </div>
                ))
              )
            ) : (
              <div className="pt-2">
                {selectedIncident && (
                  <div className="mb-4 text-xs text-blue-400 bg-blue-950/20 border border-blue-500/20 p-3 rounded-lg">
                    Selected: <span className="font-bold">#{selectedIncident.id.split('-')[0].toUpperCase()}</span>. Click Dispatch to assign.
                  </div>
                )}
                <ResourceList
                  resources={resources}
                  selectedIncidentId={selectedIncident?.id ?? null}
                  onAssigned={loadAll}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Slide-in Detail Panel */}
      <IncidentDetailPanel />
    </div>
  );
}
