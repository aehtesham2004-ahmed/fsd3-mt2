const BASE = `${import.meta.env.VITE_API_URL || ''}/api/complaints`;
async function request(url, options) {
  const response = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export const complaintsApi = {
  list: (params = '') => request(`${BASE}${params ? `?${params}` : ''}`),
  get: (id) => request(`${BASE}/${id}`),
  create: (data) => request(BASE, { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`${BASE}/${id}`, { method: 'DELETE' }),
};
