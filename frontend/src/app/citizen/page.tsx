"use client";

import { useState } from 'react';
import { submitSOS, getIncidentByIdPublic } from '@/services/api';
import { Camera, Mic, MapPin, AlertTriangle, CheckCircle, Search, Clock, Zap } from 'lucide-react';

const LIFECYCLE_LABELS: Record<string, { label: string; color: string }> = {
  Pending:     { label: 'Report Received',    color: 'text-yellow-400' },
  Assigned:    { label: 'Team Assigned',       color: 'text-blue-400'   },
  'In Progress':{ label: 'Rescue Underway',    color: 'text-orange-400' },
  Resolved:    { label: 'Victim Safe',         color: 'text-green-400'  },
  Closed:      { label: 'Incident Closed',     color: 'text-slate-400'  },
};

export default function CitizenPortal() {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [incidentId, setIncidentId] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [voiceFile, setVoiceFile] = useState<File | null>(null);

  // Status tracker
  const [trackId, setTrackId] = useState('');
  const [trackedIncident, setTrackedIncident] = useState<any>(null);
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackError, setTrackError] = useState('');

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => alert('Error getting location: ' + err.message)
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location) { alert('Please provide your location first.'); return; }
    setStatus('submitting');
    try {
      const res = await submitSOS({ description, lat: location.lat, lng: location.lng, media_urls: [] });
      setStatus('success');
      setIncidentId(res.incident_id);
    } catch {
      setStatus('error');
    }
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackId.trim()) return;
    setTrackLoading(true);
    setTrackError('');
    setTrackedIncident(null);
    try {
      const data = await getIncidentByIdPublic(trackId.trim());
      setTrackedIncident(data);
    } catch {
      setTrackError('Incident not found. Please check your tracking ID.');
    } finally {
      setTrackLoading(false);
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8">
        <div className="glass-panel p-10 rounded-2xl max-w-md w-full text-center border-green-500/30">
          <div className="text-green-400 mb-6 flex justify-center">
            <CheckCircle size={80} className="drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">SOS Transmitted</h2>
          <p className="text-slate-400 mb-8 font-light">Your emergency has been received and routed to the nearest response unit.</p>
          <div className="bg-slate-950/50 p-4 rounded-lg text-left mb-8 border border-slate-700/50">
            <p className="text-sm text-slate-500 mb-1">Save this Tracking ID to check your rescue status:</p>
            <p className="font-mono text-lg text-green-400 break-all">{incidentId}</p>
          </div>
          <button onClick={() => { setStatus('idle'); setDescription(''); setLocation(null); }}
            className="w-full bg-slate-800 text-white py-3 rounded-lg hover:bg-slate-700 transition font-medium mb-3">
            Submit Another Report
          </button>
          <button onClick={() => { setTrackId(incidentId); setStatus('idle'); }}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-500 transition font-medium">
            Track This Incident
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 gap-6">
      
      {/* SOS Form */}
      <div className="glass-panel p-6 md:p-10 rounded-2xl max-w-md w-full relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/20 rounded-full blur-[60px] pointer-events-none"></div>
        <div className="flex items-center gap-3 mb-8 text-red-500">
          <AlertTriangle size={32} className="drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
          <h1 className="text-3xl font-bold text-white tracking-tight">Emergency SOS</h1>
        </div>

        {status === 'error' && (
          <div className="bg-red-950/50 border border-red-500/50 text-red-200 p-4 rounded-lg mb-6 text-sm">
            Failed to submit. Ensure the backend is running.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">What is the emergency?</label>
            <textarea required rows={4} value={description} onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-950/50 border-slate-700 rounded-lg border p-4 text-white focus:ring-red-500 focus:border-red-500 placeholder-slate-600 transition"
              placeholder="E.g. Flood water entered house. 2 elderly people trapped. Need immediate rescue." />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Your Location (Required)</label>
            <button type="button" onClick={getLocation}
              className="flex items-center justify-center gap-2 w-full bg-slate-800/80 text-white px-4 py-3 rounded-lg border border-slate-600 hover:bg-slate-700 transition font-medium">
              <MapPin size={20} className={location ? "text-green-400" : "text-blue-400"} />
              {location ? "GPS Captured ✓" : "Get GPS Location"}
            </button>
            {location && (
              <p className="text-xs text-green-400 mt-2 font-mono">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse mr-1"></span>
                {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Attach Media (Optional)</label>
            <div className="flex gap-4">
              <label className="flex flex-col items-center justify-center flex-1 border-2 border-dashed border-slate-700 bg-slate-900/30 rounded-lg p-5 hover:bg-slate-800/50 transition text-slate-400 cursor-pointer group">
                <input type="file" accept="image/*" className="hidden" onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} />
                <Camera size={28} className={`mb-2 ${imageFile ? "text-green-400" : "group-hover:text-blue-400"}`} />
                <span className="text-xs font-medium">{imageFile ? "✓ Photo" : "Photo"}</span>
              </label>
              <label className="flex flex-col items-center justify-center flex-1 border-2 border-dashed border-slate-700 bg-slate-900/30 rounded-lg p-5 hover:bg-slate-800/50 transition text-slate-400 cursor-pointer group">
                <input type="file" accept="audio/*" className="hidden" onChange={(e) => setVoiceFile(e.target.files?.[0] ?? null)} />
                <Mic size={28} className={`mb-2 ${voiceFile ? "text-green-400" : "group-hover:text-blue-400"}`} />
                <span className="text-xs font-medium">{voiceFile ? "✓ Voice" : "Voice"}</span>
              </label>
            </div>
          </div>

          <button type="submit" disabled={status === 'submitting' || !location}
            className={`w-full text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 flex justify-center items-center gap-2
              ${status === 'submitting' || !location
                ? 'bg-slate-700 cursor-not-allowed opacity-50'
                : 'bg-red-600 hover:bg-red-500 hover:scale-[1.02] shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_30px_rgba(239,68,68,0.6)]'}`}>
            {status === 'submitting' ? 'Transmitting...' : '🆘 SEND SOS NOW'}
          </button>
        </form>
      </div>

      {/* Status Tracker */}
      <div className="glass-panel p-6 rounded-2xl max-w-md w-full">
        <div className="flex items-center gap-3 mb-5 text-blue-400">
          <Search size={24} />
          <h2 className="text-xl font-bold text-white">Track Your Rescue</h2>
        </div>
        <form onSubmit={handleTrack} className="flex gap-2 mb-4">
          <input type="text" value={trackId} onChange={(e) => setTrackId(e.target.value)}
            className="flex-1 bg-slate-950/50 border border-slate-700 rounded-lg p-3 text-sm text-white placeholder-slate-600 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Paste your Incident ID..." />
          <button type="submit" disabled={trackLoading}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-3 rounded-lg font-bold transition text-sm">
            {trackLoading ? '...' : 'Track'}
          </button>
        </form>

        {trackError && <p className="text-red-400 text-sm">{trackError}</p>}

        {trackedIncident && (
          <div className="space-y-4">
            <div className={`p-4 rounded-xl border ${trackedIncident.priority_level === 'Critical' ? 'border-red-500/40 bg-red-950/20' : 'border-slate-700/50 bg-slate-900/30'}`}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Status</span>
                <span className={`text-sm font-bold ${LIFECYCLE_LABELS[trackedIncident.status]?.color || 'text-slate-300'}`}>
                  {LIFECYCLE_LABELS[trackedIncident.status]?.label || trackedIncident.status}
                </span>
              </div>
              <p className="text-sm text-slate-300">"{trackedIncident.description}"</p>
            </div>

            <div>
              <p className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-3 flex items-center gap-2">
                <Clock size={12} /> Activity Timeline
              </p>
              {(trackedIncident.timeline || []).map((entry: any, i: number) => (
                <div key={i} className="flex gap-3 pb-3 text-xs">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                  <div>
                    <span className="text-slate-300 font-medium capitalize">{entry.action?.replace(/_/g, ' ')}</span>
                    {entry.new && <span className="text-slate-500"> → {entry.new}</span>}
                    <p className="text-slate-600">{new Date(entry.at).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
