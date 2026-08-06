import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface SOSRequest {
  description: string;
  lat: number;
  lng: number;
  media_urls?: string[];
}

export const submitSOS = async (data: SOSRequest) => {
  const response = await api.post('/sos/', data);
  return response.data;
};

export const getIncidents = async () => {
  const response = await api.get('/sos/');
  return response.data;
};

export const updateHospital = async (id: string, capacity: number, occupied: number) => {
  const response = await api.put(`/hospital/${id}`, { capacity, occupied });
  return response.data;
};

export const updateShelter = async (id: string, capacity: number, occupied: number) => {
  const response = await api.put(`/shelter/${id}`, { capacity, occupied });
  return response.data;
};

export const getDashboardStats = async () => {
  const response = await api.get('/dashboard/stats');
  return response.data;
};

export const getResources = async () => {
  const response = await api.get('/resources/');
  return response.data;
};

export const assignResource = async (resourceId: string, incidentId: string) => {
  const response = await api.put(`/resources/${resourceId}/assign`, { incident_id: incidentId });
  return response.data;
};

export const releaseResource = async (resourceId: string) => {
  const response = await api.put(`/resources/${resourceId}/release`);
  return response.data;
};

export const getIncidentDetail = async (incidentId: string) => {
  const response = await api.get(`/sos/${incidentId}`);
  return response.data;
};

export const updateIncidentStatus = async (incidentId: string, status: string) => {
  const response = await api.put(`/sos/${incidentId}/status`, { status });
  return response.data;
};

export const getIncidentByIdPublic = async (incidentId: string) => {
  const response = await api.get(`/sos/${incidentId}`);
  return response.data;
};
