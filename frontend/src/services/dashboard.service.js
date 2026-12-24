export async function getDashboard() {
  const response = await fetch('/api/dashboard');
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Could not load dashboard');
  return data;
}
