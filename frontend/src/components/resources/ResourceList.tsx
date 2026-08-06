"use client";

import { useState } from 'react';
import { assignResource, releaseResource } from '@/services/api';
import { Anchor, Ambulance, Flame, Users, CheckCircle, Loader2 } from 'lucide-react';

interface Resource {
  id: string;
  name: string;
  type: string;
  status: string;
  location_name: string | null;
  assigned_incident_id: string | null;
}

interface ResourceListProps {
  resources: Resource[];
  selectedIncidentId: string | null;
  onAssigned: () => void;
}

const typeIcon: Record<string, React.ElementType> = {
  Boat: Anchor,
  Ambulance: Ambulance,
  FireTruck: Flame,
  RescueTeam: Users,
};

const typeColor: Record<string, string> = {
  Boat: 'text-blue-400',
  Ambulance: 'text-green-400',
  FireTruck: 'text-orange-400',
  RescueTeam: 'text-purple-400',
};

export default function ResourceList({ resources, selectedIncidentId, onAssigned }: ResourceListProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const handleAssign = async (resourceId: string) => {
    if (!selectedIncidentId) return alert('Please select an incident first from the feed.');
    setLoading(resourceId);
    try {
      await assignResource(resourceId, selectedIncidentId);
      onAssigned();
    } catch (e: any) {
      alert('Failed to assign: ' + (e?.response?.data?.detail || e.message));
    } finally {
      setLoading(null);
    }
  };

  const handleRelease = async (resourceId: string) => {
    setLoading(resourceId);
    try {
      await releaseResource(resourceId);
      onAssigned();
    } catch (e: any) {
      alert('Failed to release: ' + (e?.response?.data?.detail || e.message));
    } finally {
      setLoading(null);
    }
  };

  if (resources.length === 0) {
    return <p className="text-slate-500 text-sm text-center py-6">No resources loaded.</p>;
  }

  return (
    <div className="space-y-3">
      {resources.map((r) => {
        const Icon = typeIcon[r.type] || Users;
        const color = typeColor[r.type] || 'text-slate-400';
        const isDeployed = r.status === 'Deployed';
        const isLoading = loading === r.id;

        return (
          <div key={r.id} className={`rounded-xl p-4 border flex items-center gap-3 transition ${isDeployed ? 'border-orange-500/30 bg-orange-950/10' : 'border-slate-700/50 bg-slate-900/30'}`}>
            <div className="bg-slate-800 p-2 rounded-lg shrink-0">
              <Icon size={20} className={color} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm text-white truncate">{r.name}</p>
              <p className="text-xs text-slate-500">{r.location_name || r.type}</p>
            </div>
            <div className="shrink-0">
              {isDeployed ? (
                <button
                  onClick={() => handleRelease(r.id)}
                  disabled={isLoading}
                  className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-lg transition font-medium flex items-center gap-1"
                >
                  {isLoading ? <Loader2 size={12} className="animate-spin" /> : <CheckCircle size={12} />}
                  Release
                </button>
              ) : (
                <button
                  onClick={() => handleAssign(r.id)}
                  disabled={isLoading || !selectedIncidentId}
                  className="text-xs bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white px-3 py-1.5 rounded-lg transition font-medium flex items-center gap-1"
                >
                  {isLoading ? <Loader2 size={12} className="animate-spin" /> : null}
                  Dispatch
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
