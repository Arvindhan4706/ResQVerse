"use client";

import { useState } from 'react';
import { updateIncidentStatus } from '@/services/api';
import { X, MapPin, Brain, Clock, CheckCircle, Loader2, AlertTriangle, Zap } from 'lucide-react';
import { useIncidentStore } from '@/store/incidentStore';

const LIFECYCLE = ['Pending', 'Assigned', 'In Progress', 'Resolved', 'Closed'];

const priorityColor: Record<string, string> = {
  Critical: 'text-red-400 border-red-500/50 bg-red-950/30',
  High:     'text-orange-400 border-orange-500/30 bg-orange-950/20',
  Medium:   'text-yellow-400 border-yellow-500/20 bg-slate-900/40',
  Low:      'text-blue-400 border-blue-500/20 bg-slate-900/40',
};

export default function IncidentDetailPanel() {
  const { selectedIncident, setSelectedIncident, updateIncidentStatus: storeUpdate } = useIncidentStore();
  const [statusLoading, setStatusLoading] = useState(false);

  if (!selectedIncident) return null;

  const pColor = priorityColor[selectedIncident.priority_level] || priorityColor.Low;
  const currentStep = LIFECYCLE.indexOf(selectedIncident.status);

  const handleStatusChange = async (newStatus: string) => {
    setStatusLoading(true);
    try {
      await updateIncidentStatus(selectedIncident.id, newStatus);
      storeUpdate(selectedIncident.id, newStatus);
    } catch (e: any) {
      alert('Failed to update: ' + (e?.response?.data?.detail || e.message));
    } finally {
      setStatusLoading(false);
    }
  };

  const nextStatus = LIFECYCLE[currentStep + 1] ?? null;
  const aiSummary = selectedIncident.ai_summary as Record<string, any> | null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={() => setSelectedIncident(null)}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" />
      
      {/* Panel */}
      <div
        className="relative w-full max-w-lg h-full glass-panel border-l border-slate-700/50 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-700/50 flex justify-between items-start shrink-0">
          <div>
            <div className={`inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-sm border mb-3 ${pColor}`}>
              <AlertTriangle size={12} />
              {selectedIncident.priority_level} · SCORE {selectedIncident.priority_score}
            </div>
            <h2 className="text-lg font-bold text-white">Incident Detail</h2>
            <p className="text-xs text-slate-500 font-mono mt-1">#{selectedIncident.id.split('-')[0].toUpperCase()}</p>
          </div>
          <button
            onClick={() => setSelectedIncident(null)}
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Description */}
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-700/40">
            <p className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-2">Citizen Report</p>
            <p className="text-slate-200 text-sm leading-relaxed">"{selectedIncident.description}"</p>
          </div>

          {/* Location */}
          {selectedIncident.lat && selectedIncident.lng && (
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={16} className="text-blue-400 shrink-0" />
              <span className="text-slate-300 font-mono">
                {selectedIncident.lat.toFixed(4)}, {selectedIncident.lng.toFixed(4)}
              </span>
            </div>
          )}

          {/* AI Summary */}
          {aiSummary && Object.keys(aiSummary).length > 0 && (
            <div className="bg-blue-950/20 border border-blue-500/20 p-4 rounded-xl">
              <p className="text-xs font-bold tracking-widest text-blue-400 uppercase mb-3 flex items-center gap-2">
                <Brain size={14} /> AI Analysis
              </p>
              <div className="space-y-2">
                {Object.entries(aiSummary).map(([key, val]) => (
                  <div key={key} className="flex justify-between text-xs">
                    <span className="text-slate-400 capitalize">{key.replace(/_/g, ' ')}</span>
                    <span className="text-slate-200 font-medium">{String(val)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Incident Lifecycle */}
          <div>
            <p className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-4 flex items-center gap-2">
              <Clock size={14} /> Incident Lifecycle
            </p>
            <div className="relative flex flex-col gap-0">
              {LIFECYCLE.map((step, i) => {
                const isDone = i < currentStep;
                const isCurrent = i === currentStep;
                return (
                  <div key={step} className="flex items-start gap-3 pb-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shrink-0 transition-all ${isDone ? 'bg-green-500 border-green-500' : isCurrent ? 'border-blue-400 bg-blue-500/20' : 'border-slate-700 bg-slate-900'}`}>
                        {isDone && <CheckCircle size={12} className="text-white" />}
                        {isCurrent && <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />}
                      </div>
                      {i < LIFECYCLE.length - 1 && (
                        <div className={`w-0.5 h-6 mt-1 ${isDone ? 'bg-green-500' : 'bg-slate-700'}`} />
                      )}
                    </div>
                    <span className={`text-sm pt-0.5 ${isCurrent ? 'text-white font-bold' : isDone ? 'text-green-400' : 'text-slate-600'}`}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer action */}
        {nextStatus && (
          <div className="p-6 border-t border-slate-700/50 shrink-0">
            <button
              onClick={() => handleStatusChange(nextStatus)}
              disabled={statusLoading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 transition shadow-[0_0_15px_rgba(37,99,235,0.3)]"
            >
              {statusLoading ? <Loader2 size={18} className="animate-spin" /> : <Zap size={18} />}
              Advance to: {nextStatus}
            </button>
          </div>
        )}
        {!nextStatus && (
          <div className="p-6 border-t border-slate-700/50 shrink-0">
            <div className="w-full bg-green-600/20 border border-green-500/30 text-green-400 py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 text-sm">
              <CheckCircle size={18} /> Incident Closed
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
