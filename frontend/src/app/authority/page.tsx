"use client";

import { useEffect, useState } from 'react';
import { getIncidents } from '@/services/api';
import Map, { Marker, NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle, MapPin, Activity } from 'lucide-react';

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
    // Poll every 10 seconds for real-time feel (until WebSockets are added)
    const interval = setInterval(fetchIncidents, 10000);
    return () => clearInterval(interval);
  }, []);

  const getPriorityColor = (level: string) => {
    if (level === 'Critical') return 'bg-red-500';
    if (level === 'High') return 'bg-orange-500';
    if (level === 'Medium') return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  const getPriorityHex = (level: string) => {
    if (level === 'Critical') return '#ef4444';
    if (level === 'High') return '#f97316';
    if (level === 'Medium') return '#eab308';
    return '#3b82f6';
  };

  const chartData = [
    { name: 'Critical', count: incidents.filter(i => i.priority_level === 'Critical').length, color: '#ef4444' },
    { name: 'High', count: incidents.filter(i => i.priority_level === 'High').length, color: '#f97316' },
    { name: 'Medium', count: incidents.filter(i => i.priority_level === 'Medium').length, color: '#eab308' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-slate-900 text-white p-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <Activity size={24} className="text-red-500" />
          <h1 className="text-xl font-bold">ResQVerse Command Center</h1>
        </div>
        <div className="text-sm text-gray-300">
          Live Status: <span className="text-green-400 font-bold ml-1">● Active</span>
        </div>
      </header>

      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: Map & Analytics */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          
          <div className="bg-white rounded-xl shadow-sm border p-4 h-[400px] relative overflow-hidden flex flex-col">
            <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
              <MapPin size={20} /> Live Incident Map
            </h2>
            <div className="flex-1 rounded-lg overflow-hidden border">
              <Map
                initialViewState={{
                  longitude: 0,
                  latitude: 0,
                  zoom: 2
                }}
                mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
              >
                <NavigationControl position="top-right" />
                {incidents.map((incident) => (
                  incident.lng && incident.lat ? (
                    <Marker 
                      key={incident.id} 
                      longitude={incident.lng} 
                      latitude={incident.lat}
                      anchor="bottom"
                    >
                      <div className={`p-1 rounded-full text-white shadow-lg ${getPriorityColor(incident.priority_level)}`}>
                        <AlertTriangle size={16} />
                      </div>
                    </Marker>
                  ) : null
                ))}
              </Map>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-4 h-[300px]">
            <h2 className="text-lg font-bold mb-4">Incident Priority Breakdown</h2>
            <ResponsiveContainer width="100%" height="80%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RIGHT COLUMN: Feed */}
        <div className="bg-white rounded-xl shadow-sm border flex flex-col h-[724px]">
          <div className="p-4 border-b bg-gray-50 rounded-t-xl">
            <h2 className="text-lg font-bold">Active SOS Feed</h2>
            <p className="text-xs text-gray-500">Sorted by AI Priority Score</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {loading ? (
              <p className="text-center text-gray-500">Loading feed...</p>
            ) : incidents.length === 0 ? (
              <p className="text-center text-gray-500">No active incidents.</p>
            ) : (
              incidents.map((incident) => (
                <div key={incident.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-bold px-2 py-1 rounded text-white ${getPriorityColor(incident.priority_level)}`}>
                      {incident.priority_level} ({incident.priority_score})
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(incident.created_at).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-800 mb-3">
                    "{incident.description}"
                  </p>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-slate-900 text-white text-xs py-2 rounded hover:bg-slate-800">
                      Dispatch Team
                    </button>
                    <button className="flex-1 border text-xs py-2 rounded hover:bg-gray-50">
                      Details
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
