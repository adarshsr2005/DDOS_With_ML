const BASE = '/api/traffic';   // ← remove the http://localhost:5000 part

export const analyze  = (features) =>
  fetch(`${BASE}/analyze`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(features),
  }).then(r => r.json());

export const getLogs  = () => fetch(`${BASE}/logs`).then(r => r.json());
export const getStats = () => fetch(`${BASE}/stats`).then(r => r.json());