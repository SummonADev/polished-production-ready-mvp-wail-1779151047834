import { UserProfile, Appointment } from '@/types';

const PROFILE_KEY = 'barkandbow_profile';
const APPOINTMENTS_KEY = 'barkandbow_appointments';

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function clearProfile(): void {
  localStorage.removeItem(PROFILE_KEY);
}

export function saveAppointment(appointment: Appointment): void {
  const existing = loadAppointments();
  existing.push(appointment);
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(existing));
}

export function loadAppointments(): Appointment[] {
  try {
    const raw = localStorage.getItem(APPOINTMENTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Appointment[];
  } catch {
    return [];
  }
}

export function clearAppointments(): void {
  localStorage.removeItem(APPOINTMENTS_KEY);
}
