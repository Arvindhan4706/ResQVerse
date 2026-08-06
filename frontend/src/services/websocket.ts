import { useIncidentStore } from '@/store/incidentStore';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000/api/ws';

let socket: WebSocket | null = null;
let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

export function connectWebSocket() {
  if (typeof window === 'undefined') return;

  try {
    socket = new WebSocket(WS_URL);

    socket.onopen = () => {
      console.log('[ResQVerse WS] Connected');
      if (reconnectTimer) clearTimeout(reconnectTimer);
    };

    socket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        handleMessage(message);
      } catch (e) {
        console.error('[ResQVerse WS] Failed to parse message:', e);
      }
    };

    socket.onclose = () => {
      console.warn('[ResQVerse WS] Disconnected. Reconnecting in 5s...');
      // Gracefully fall back to polling on disconnect
      reconnectTimer = setTimeout(connectWebSocket, 5000);
    };

    socket.onerror = (err) => {
      console.error('[ResQVerse WS] Error:', err);
      socket?.close();
    };
  } catch (e) {
    console.error('[ResQVerse WS] Could not connect, will rely on polling.');
  }
}

function handleMessage(message: { type: string; payload: any }) {
  const { fetchIncidents, updateIncidentStatus } = useIncidentStore.getState();

  switch (message.type) {
    case 'new_incident':
    case 'incident_update':
      // Refresh the full list on any incident event
      fetchIncidents();
      break;
    case 'status_changed':
      updateIncidentStatus(message.payload.incident_id, message.payload.new_status);
      break;
    default:
      break;
  }
}

export function disconnectWebSocket() {
  if (reconnectTimer) clearTimeout(reconnectTimer);
  socket?.close();
  socket = null;
}
