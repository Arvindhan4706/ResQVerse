import { create } from 'zustand';
import { getIncidents } from '@/services/api';

export interface Incident {
  id: string;
  description: string;
  status: string;
  lat: number | null;
  lng: number | null;
  priority_level: string;
  priority_score: number;
  ai_summary: Record<string, any> | null;
  media_urls: string[];
  created_at: string;
}

interface IncidentStore {
  incidents: Incident[];
  selectedIncident: Incident | null;
  loading: boolean;
  fetchIncidents: () => Promise<void>;
  setSelectedIncident: (incident: Incident | null) => void;
  updateIncidentStatus: (id: string, status: string) => void;
}

export const useIncidentStore = create<IncidentStore>((set, get) => ({
  incidents: [],
  selectedIncident: null,
  loading: false,

  fetchIncidents: async () => {
    set({ loading: true });
    try {
      const data = await getIncidents();
      set({ incidents: data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  setSelectedIncident: (incident) => set({ selectedIncident: incident }),

  updateIncidentStatus: (id, status) => {
    set((state) => ({
      incidents: state.incidents.map((i) =>
        i.id === id ? { ...i, status } : i
      ),
      selectedIncident:
        state.selectedIncident?.id === id
          ? { ...state.selectedIncident, status }
          : state.selectedIncident,
    }));
  },
}));
