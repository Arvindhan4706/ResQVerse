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
