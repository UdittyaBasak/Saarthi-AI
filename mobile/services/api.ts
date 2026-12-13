// Android emulator loopback. For a physical phone, replace with your PC's
// Wi-Fi IPv4 address (for example http://192.168.1.20:8000).
const base = 'http://10.0.2.2:8000';
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  if (!base) throw new Error('demo');
  const response = await fetch(`${base}${path}`, { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json();
}
export const demoReminders = [
  { id: 1, title: 'Morning medication', category: 'Medication', scheduled_at: new Date(new Date().setHours(10,0,0,0)).toISOString(), recurrence: 'Daily', completed: false },
  { id: 2, title: 'Afternoon walk', category: 'Exercise', scheduled_at: new Date(new Date().setHours(16,0,0,0)).toISOString(), recurrence: 'Daily', completed: false },
  { id: 3, title: 'Call Ananya', category: 'Family call', scheduled_at: new Date(new Date().setHours(18,30,0,0)).toISOString(), recurrence: 'None', completed: false },
  { id: 4, title: 'Eye check-up', category: 'Appointment', scheduled_at: new Date(Date.now()+86400000).toISOString(), recurrence: 'None', completed: false }
];
