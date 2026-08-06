"use client";

import { useState } from 'react';
import { updateHospital } from '@/services/api';
import { Activity, Plus, Minus, Save } from 'lucide-react';

export default function HospitalDashboard() {
  const hospitalId = 'mock_hosp_123'; // Mocked ID for MVP
  const [capacity, setCapacity] = useState(100);
  const [occupied, setOccupied] = useState(75);
  const [status, setStatus] = useState('idle');

  const handleSave = async () => {
    setStatus('saving');
    try {
      await updateHospital(hospitalId, capacity, occupied);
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
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg w-full border">
        <div className="flex items-center gap-3 mb-6 text-green-600">
          <Activity size={32} />
          <h1 className="text-2xl font-bold">Hospital Dashboard</h1>
        </div>

        <p className="text-gray-600 mb-8">
          Manage your emergency bed capacity. This data is synced in real-time with the Command Center.
        </p>

        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg border">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Total Bed Capacity</h3>
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setCapacity(Math.max(1, capacity - 1))}
                className="p-2 bg-white border shadow-sm rounded-full hover:bg-gray-100"
              >
                <Minus size={20} />
              </button>
              <span className="text-4xl font-bold text-gray-800">{capacity}</span>
              <button 
                onClick={() => setCapacity(capacity + 1)}
                className="p-2 bg-white border shadow-sm rounded-full hover:bg-gray-100"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Occupied Beds</h3>
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setOccupied(Math.max(0, occupied - 1))}
                className="p-2 bg-white border shadow-sm rounded-full hover:bg-gray-100"
              >
                <Minus size={20} />
              </button>
              <span className="text-4xl font-bold text-blue-600">{occupied}</span>
              <button 
                onClick={() => setOccupied(Math.min(capacity, occupied + 1))}
                className="p-2 bg-white border shadow-sm rounded-full hover:bg-gray-100"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1 text-sm font-medium">
              <span>Occupancy Rate</span>
              <span className={isCritical ? "text-red-500" : "text-green-500"}>{percentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${isCritical ? "bg-red-500" : "bg-green-500"}`} 
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            {isCritical && <p className="text-xs text-red-500 mt-2 font-bold">Warning: Capacity Critical</p>}
          </div>

          <button 
            onClick={handleSave}
            disabled={status === 'saving'}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold flex justify-center items-center gap-2 transition"
          >
            <Save size={20} />
            {status === 'saving' ? 'Saving...' : status === 'saved' ? 'Saved Successfully!' : 'Sync with Command Center'}
          </button>
        </div>
      </div>
    </div>
  );
}
