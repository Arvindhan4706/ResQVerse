"use client";

import { useState } from 'react';
import { submitSOS } from '@/services/api';
import { Camera, Mic, MapPin, AlertTriangle } from 'lucide-react';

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
      // In a real implementation, we would upload imageFile and voiceFile to Firebase Storage
      // and get back the media_urls. For now, we mock it.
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
      <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
          <div className="text-green-500 mb-4 flex justify-center">
            <AlertTriangle size={64} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">SOS Received</h2>
          <p className="text-gray-600 mb-6">Your emergency has been registered. Rescue teams are being dispatched.</p>
          <div className="bg-gray-100 p-4 rounded text-left mb-6">
            <p className="text-sm text-gray-500">Incident ID</p>
            <p className="font-mono text-xs">{incidentId}</p>
          </div>
          <button 
            onClick={() => setStatus('idle')}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 flex flex-col items-center">
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg max-w-md w-full">
        <div className="flex items-center gap-3 mb-6 text-red-600">
          <AlertTriangle size={32} />
          <h1 className="text-2xl font-bold">Emergency SOS</h1>
        </div>
        
        {status === 'error' && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What is the emergency?
            </label>
            <textarea 
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm border p-3 focus:ring-red-500 focus:border-red-500"
              placeholder="E.g. Flood water entered house. 2 elderly people trapped. Need immediate rescue."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Location (Required)
            </label>
            <div className="flex items-center gap-2">
              <button 
                type="button"
                onClick={getLocation}
                className="flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded border hover:bg-gray-200 transition flex-1"
              >
                <MapPin size={20} />
                {location ? "Location Captured" : "Get GPS Location"}
              </button>
            </div>
            {location && (
              <p className="text-xs text-green-600 mt-2 font-mono">
                Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Attach Media (Optional)
            </label>
            <div className="flex gap-4">
              <label className="flex flex-col items-center justify-center flex-1 border-2 border-dashed border-gray-300 rounded-lg p-4 hover:bg-gray-50 transition text-gray-500 cursor-pointer">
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
                <Camera size={24} className={imageFile ? "text-green-500 mb-2" : "mb-2"} />
                <span className="text-xs text-center">{imageFile ? imageFile.name : "Photo"}</span>
              </label>
              <label className="flex flex-col items-center justify-center flex-1 border-2 border-dashed border-gray-300 rounded-lg p-4 hover:bg-gray-50 transition text-gray-500 cursor-pointer">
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
                <Mic size={24} className={voiceFile ? "text-green-500 mb-2" : "mb-2"} />
                <span className="text-xs text-center">{voiceFile ? voiceFile.name : "Voice"}</span>
              </label>
            </div>
          </div>

          <button 
            type="submit"
            disabled={status === 'submitting' || !location}
            className={`w-full text-white py-3 rounded-lg font-bold text-lg transition flex justify-center items-center gap-2
              ${status === 'submitting' || !location ? 'bg-red-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'}`}
          >
            {status === 'submitting' ? 'Sending...' : 'SEND SOS NOW'}
          </button>
        </form>
      </div>
    </div>
  );
}
