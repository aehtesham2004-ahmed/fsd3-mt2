export async function getDashboard() {
  const response = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/dashboard`);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Could not load dashboard');
  return data;
}
