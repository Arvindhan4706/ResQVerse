"use client";

import { useState } from 'react';
import { updateShelter } from '@/services/api';
import { Home, Plus, Minus, Save, Zap } from 'lucide-react';

export default function ShelterDashboard() {
  const shelterId = 'mock_shelter_456'; // Mocked ID for MVP
  const [capacity, setCapacity] = useState(500);
  const [occupied, setOccupied] = useState(150);
  const [status, setStatus] = useState('idle');

  const handleSave = async () => {
    setStatus('saving');
    try {
      await updateShelter(shelterId, capacity, occupied);
      setStatus('saved');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (e) {
      alert("Failed to save data");
      setStatus('idle');
    }
  };

  const percentage = Math.round((occupied / capacity) * 100) || 0;
  const isCritical = percentage >= 90;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 relative overflow-hidden">
      
      {/* Glow Effects */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[120px] -z-10 transition-colors duration-1000 ${isCritical ? 'bg-red-600/20' : 'bg-purple-500/10'}`}></div>

      <div className={`glass-panel p-8 md:p-10 rounded-2xl max-w-lg w-full border transition-colors duration-500 ${isCritical ? 'border-red-500/40 shadow-[0_0_30px_rgba(239,68,68,0.15)]' : 'border-purple-500/20'}`}>
        <div className={`flex items-center gap-3 mb-4 ${isCritical ? 'text-red-500' : 'text-purple-400'}`}>
          <Home size={32} className="drop-shadow-[0_0_10px_currentColor]" />
          <h1 className="text-3xl font-bold tracking-tight text-white">Shelter Terminal</h1>
        </div>

        <p className="text-slate-400 mb-8 font-light text-sm">
          Live sync to Command Center active. Update civilian evacuee capacity below.
        </p>

        <div className="space-y-6">
          <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-700/50 relative overflow-hidden">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Total Evacuee Capacity</h3>
            <div className="flex items-center justify-between z-10 relative">
              <button 
                onClick={() => setCapacity(Math.max(1, capacity - 10))}
                className="p-3 bg-slate-800 text-slate-300 border border-slate-600 rounded-full hover:bg-slate-700 hover:text-white transition active:scale-95"
              >
                <Minus size={20} />
              </button>
              <span className="text-5xl font-extrabold text-white font-mono">{capacity}</span>
              <button 
                onClick={() => setCapacity(capacity + 10)}
                className="p-3 bg-slate-800 text-slate-300 border border-slate-600 rounded-full hover:bg-slate-700 hover:text-white transition active:scale-95"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          <div className={`bg-slate-900/50 p-5 rounded-xl border relative overflow-hidden transition-colors duration-500 ${isCritical ? 'border-red-500/50 bg-red-950/20' : 'border-slate-700/50'}`}>
            <h3 className={`text-xs font-bold uppercase tracking-widest mb-4 ${isCritical ? 'text-red-400' : 'text-slate-500'}`}>Current Occupancy</h3>
            <div className="flex items-center justify-between z-10 relative">
              <button 
                onClick={() => setOccupied(Math.max(0, occupied - 1))}
                className="p-3 bg-slate-800 text-slate-300 border border-slate-600 rounded-full hover:bg-slate-700 hover:text-white transition active:scale-95"
              >
                <Minus size={20} />
              </button>
              <span className={`text-5xl font-extrabold font-mono ${isCritical ? 'text-red-400 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]' : 'text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]'}`}>{occupied}</span>
              <button 
                onClick={() => setOccupied(Math.min(capacity, occupied + 1))}
                className="p-3 bg-slate-800 text-slate-300 border border-slate-600 rounded-full hover:bg-slate-700 hover:text-white transition active:scale-95"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          <div className="pt-2">
            <div className="flex justify-between mb-2 text-sm font-medium">
              <span className="text-slate-300 tracking-wider text-xs">NETWORK OCCUPANCY</span>
              <span className={`font-mono ${isCritical ? "text-red-400" : "text-purple-400"}`}>{percentage}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3 border border-slate-700 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-700 ease-out ${isCritical ? "bg-red-500 shadow-[0_0_10px_#ef4444]" : "bg-purple-500 shadow-[0_0_10px_#a855f7]"}`} 
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            {isCritical && <p className="text-xs text-red-400 mt-3 font-bold flex items-center gap-1 animate-pulse"><Zap size={14}/> SYSTEM WARNING: CAPACITY CRITICAL</p>}
          </div>

          <button 
            onClick={handleSave}
            disabled={status === 'saving'}
            className={`w-full py-4 rounded-xl font-bold text-sm tracking-wider flex justify-center items-center gap-2 transition-all mt-4
              ${status === 'saving' ? 'bg-slate-700 text-slate-400' 
                : status === 'saved' ? 'bg-green-600 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]' 
                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:-translate-y-0.5'}`}
          >
            <Save size={18} />
            {status === 'saving' ? 'UPLOADING...' : status === 'saved' ? 'SYNC SUCCESSFUL' : 'SYNC TO COMMAND CENTER'}
          </button>
        </div>
      </div>
    </div>
  );
}
