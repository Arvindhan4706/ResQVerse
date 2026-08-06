"use client";

import { useState } from 'react';
import { submitSOS } from '@/services/api';
import { Camera, Mic, MapPin, AlertTriangle, CheckCircle } from 'lucide-react';

export default function CitizenPortal() {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [incidentId, setIncidentId] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [voiceFile, setVoiceFile] = useState<File | null>(null);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          alert("Error getting location: " + error.message);
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location) {
      alert("Please provide your location first.");
      return;
    }

    setStatus('submitting');
    try {
      const mockMediaUrls = [];
      if (imageFile) mockMediaUrls.push('mock_image_url');
      if (voiceFile) mockMediaUrls.push('mock_voice_url');

      const res = await submitSOS({
        description,
        lat: location.lat,
        lng: location.lng,
        media_urls: mockMediaUrls
      });
      setStatus('success');
      setIncidentId(res.incident_id);
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err.message || 'Failed to submit SOS');
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8">
        <div className="glass-panel p-10 rounded-2xl max-w-md w-full text-center border-green-500/30">
          <div className="text-green-400 mb-6 flex justify-center">
            <CheckCircle size={80} className="drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">SOS Received</h2>
          <p className="text-slate-400 mb-8 font-light">Your emergency has been registered in the tactical network. Rescue teams are being dispatched.</p>
          <div className="bg-slate-950/50 p-4 rounded-lg text-left mb-8 border border-slate-700/50">
            <p className="text-sm text-slate-500 mb-1">Incident Tracking ID</p>
            <p className="font-mono text-lg text-green-400">{incidentId}</p>
          </div>
          <button 
            onClick={() => setStatus('idle')}
            className="w-full bg-slate-800 text-white py-3 rounded-lg hover:bg-slate-700 transition font-medium"
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <div className="glass-panel p-6 md:p-10 rounded-2xl max-w-md w-full relative overflow-hidden">
        
        {/* Glow behind the panel */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/20 rounded-full blur-[60px] pointer-events-none"></div>

        <div className="flex items-center gap-3 mb-8 text-red-500">
          <AlertTriangle size={32} className="drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
          <h1 className="text-3xl font-bold neon-text-red text-white tracking-tight">Emergency SOS</h1>
        </div>
        
        {status === 'error' && (
          <div className="bg-red-950/50 border border-red-500/50 text-red-200 p-4 rounded-lg mb-6 text-sm">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              What is the emergency?
            </label>
            <textarea 
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-950/50 border-slate-700 rounded-lg border p-4 text-white focus:ring-red-500 focus:border-red-500 placeholder-slate-600 transition"
              placeholder="E.g. Flood water entered house. 2 elderly people trapped. Need immediate rescue."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Your Location (Required)
            </label>
            <div className="flex items-center gap-2">
              <button 
                type="button"
                onClick={getLocation}
                className="flex items-center justify-center gap-2 bg-slate-800/80 text-white px-4 py-3 rounded-lg border border-slate-600 hover:bg-slate-700 transition flex-1 font-medium"
              >
                <MapPin size={20} className={location ? "text-green-400" : "text-blue-400"} />
                {location ? "GPS Captured" : "Get GPS Location"}
              </button>
            </div>
            {location && (
              <p className="text-xs text-green-400 mt-2 font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Attach Media (Optional)
            </label>
            <div className="flex gap-4">
              <label className="flex flex-col items-center justify-center flex-1 border-2 border-dashed border-slate-700 bg-slate-900/30 rounded-lg p-5 hover:bg-slate-800/50 transition text-slate-400 cursor-pointer group">
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      setImageFile(e.target.files[0]);
                    }
                  }}
                />
                <Camera size={28} className={`mb-2 transition ${imageFile ? "text-green-400" : "group-hover:text-blue-400"}`} />
                <span className="text-xs font-medium text-center">{imageFile ? imageFile.name : "Photo"}</span>
              </label>
              <label className="flex flex-col items-center justify-center flex-1 border-2 border-dashed border-slate-700 bg-slate-900/30 rounded-lg p-5 hover:bg-slate-800/50 transition text-slate-400 cursor-pointer group">
                <input 
                  type="file" 
                  accept="audio/*" 
                  className="hidden" 
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      setVoiceFile(e.target.files[0]);
                    }
                  }}
                />
                <Mic size={28} className={`mb-2 transition ${voiceFile ? "text-green-400" : "group-hover:text-blue-400"}`} />
                <span className="text-xs font-medium text-center">{voiceFile ? voiceFile.name : "Voice"}</span>
              </label>
            </div>
          </div>

          <button 
            type="submit"
            disabled={status === 'submitting' || !location}
            className={`w-full text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 flex justify-center items-center gap-2 mt-4
              ${status === 'submitting' || !location 
                ? 'bg-slate-700 cursor-not-allowed opacity-50' 
                : 'bg-red-600 hover:bg-red-500 hover:scale-[1.02] shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_30px_rgba(239,68,68,0.6)]'}`}
          >
            {status === 'submitting' ? 'Transmitting to Network...' : 'SEND SOS NOW'}
          </button>
        </form>
      </div>
    </div>
  );
}
