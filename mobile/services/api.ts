import { handleLocalRequest } from './localBackend';

// Demo API logic is included in the React Native bundle, so the phone does not
// need a development server running on the computer or a network connection.
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  return handleLocalRequest<T>(path, init);
}
export const demoReminders = [
  { id: 1, title: 'Morning medication', category: 'Medication', scheduled_at: new Date(new Date().setHours(10,0,0,0)).toISOString(), recurrence: 'Daily', completed: false },
  { id: 2, title: 'Afternoon walk', category: 'Exercise', scheduled_at: new Date(new Date().setHours(16,0,0,0)).toISOString(), recurrence: 'Daily', completed: false },
  { id: 3, title: 'Call Ananya', category: 'Family call', scheduled_at: new Date(new Date().setHours(18,30,0,0)).toISOString(), recurrence: 'None', completed: false },
  { id: 4, title: 'Eye check-up', category: 'Appointment', scheduled_at: new Date(Date.now()+86400000).toISOString(), recurrence: 'None', completed: false }
];
