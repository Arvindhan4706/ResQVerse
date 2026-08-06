"use client";

import { useEffect, useState } from 'react';
import { getIncidents } from '@/services/api';
import Map, { Marker, NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle, MapPin, Activity, Radio } from 'lucide-react';

export default function AuthorityDashboard() {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const data = await getIncidents();
        setIncidents(data);
      } catch (err) {
        console.error("Failed to fetch incidents", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchIncidents();
    const interval = setInterval(fetchIncidents, 10000);
    return () => clearInterval(interval);
  }, []);

  const getPriorityColor = (level: string) => {
    if (level === 'Critical') return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]';
    if (level === 'High') return 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]';
    if (level === 'Medium') return 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]';
    return 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]';
  };

  const getPriorityBorder = (level: string) => {
    if (level === 'Critical') return 'border-red-500/50 bg-red-950/20 pulse-border-red';
    if (level === 'High') return 'border-orange-500/30 bg-orange-950/10';
    if (level === 'Medium') return 'border-yellow-500/20 bg-slate-900/40';
    return 'border-slate-700/50 bg-slate-900/40';
  };

  const chartData = [
    { name: 'Critical', count: incidents.filter(i => i.priority_level === 'Critical').length, color: '#ef4444' },
    { name: 'High', count: incidents.filter(i => i.priority_level === 'High').length, color: '#f97316' },
    { name: 'Medium', count: incidents.filter(i => i.priority_level === 'Medium').length, color: '#eab308' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="glass-panel border-b-0 border-slate-700/50 text-white p-4 px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Activity size={26} className="text-red-500 animate-pulse" />
          <h1 className="text-xl font-bold tracking-wider">COMMAND <span className="font-light text-slate-400">CENTER</span></h1>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium bg-green-950/50 border border-green-500/30 text-green-400 px-3 py-1.5 rounded-full">
          <Radio size={16} className="animate-pulse" />
          LIVE NETWORK ACTIVE
        </div>
      </header>

      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: Map & Analytics */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          
          <div className="glass-panel rounded-2xl h-[450px] relative overflow-hidden flex flex-col p-1">
            <div className="absolute top-4 left-4 z-10 glass-panel px-4 py-2 rounded-lg flex items-center gap-2">
               <MapPin size={18} className="text-blue-400" /> 
               <span className="font-bold text-sm">Tactical Map</span>
            </div>
            <div className="flex-1 rounded-xl overflow-hidden border border-slate-700/50">
              <Map
                initialViewState={{
                  longitude: 0,
                  latitude: 0,
                  zoom: 2
                }}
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
                    >
                      <div className={`p-1.5 rounded-full text-white ${getPriorityColor(incident.priority_level)}`}>
                        <AlertTriangle size={16} />
                      </div>
                    </Marker>
                  ) : null
                ))}
              </Map>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 h-[280px]">
            <h2 className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-4">Priority Breakdown</h2>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#94a3b8', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} stroke="#64748b" tick={{fill: '#94a3b8', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={60}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RIGHT COLUMN: Feed */}
        <div className="glass-panel rounded-2xl flex flex-col h-[754px] border-t-4 border-t-red-500">
          <div className="p-5 border-b border-slate-700/50 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-white">Active SOS Feed</h2>
              <p className="text-xs text-slate-400 font-mono mt-1">Sorted by AI Priority Score</p>
            </div>
            <div className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded border border-red-500/30">
              {incidents.length} TOTAL
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4">
                <Activity size={32} className="animate-spin text-slate-600" />
                <p>Decrypting incoming feeds...</p>
              </div>
            ) : incidents.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-500">
                <CheckCircle size={48} className="text-green-900 mb-4" />
                <p>No active incidents.</p>
              </div>
            ) : (
              incidents.map((incident) => (
                <div key={incident.id} className={`backdrop-blur-md rounded-xl p-5 border transition-all duration-300 hover:-translate-y-1 ${getPriorityBorder(incident.priority_level)}`}>
                  <div className="flex justify-between items-start mb-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-sm text-white ${getPriorityColor(incident.priority_level)}`}>
                      {incident.priority_level} SCORE: {incident.priority_score}
                    </span>
                    <span className="text-xs text-slate-400 font-mono bg-slate-950/50 px-2 py-1 rounded">
                      {new Date(incident.created_at).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-200 mb-4 leading-relaxed">
                    "{incident.description}"
                  </p>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2.5 rounded-lg transition shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                      DISPATCH
                    </button>
                    <button className="flex-1 border border-slate-600 text-slate-300 hover:bg-slate-800 text-xs font-bold py-2.5 rounded-lg transition">
                      DETAILS
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
