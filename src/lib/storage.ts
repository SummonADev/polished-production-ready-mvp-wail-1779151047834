import type {
  AppState,
  OnboardingData,
  BookingOrder,
  WaitlistEntry,
  SurveyResponse,
  AnalyticsEvent,
} from '@/types';

const STORAGE_KEY = 'bark_and_bow_state';

function defaultState(): AppState {
  return {
    onboarding: null,
    orders: [],
    waitlistEntries: [],
    surveyResponses: [],
    analyticsEvents: [],
    currentUser: null,
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // silently fail if storage is unavailable
  }
}

export function clearState(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function saveOnboarding(data: OnboardingData): void {
  const state = loadState();
  state.onboarding = data;
  state.currentUser = data;
  saveState(state);
}

export function saveOrder(order: BookingOrder): void {
  const state = loadState();
  const idx = state.orders.findIndex((o) => o.id === order.id);
  if (idx >= 0) {
    state.orders[idx] = order;
  } else {
    state.orders.push(order);
  }
  saveState(state);
}

export function saveWaitlistEntry(entry: WaitlistEntry): void {
  const state = loadState();
  state.waitlistEntries.push(entry);
  saveState(state);
}

export function saveSurveyResponse(response: SurveyResponse): void {
  const state = loadState();
  state.surveyResponses.push(response);
  saveState(state);
}

export function trackEvent(event: string, data?: Record<string, string>): void {
  const state = loadState();
  const evt: AnalyticsEvent = {
    event,
    timestamp: new Date().toISOString(),
    data,
  };
  state.analyticsEvents.push(evt);
  saveState(state);
  // In production, send to analytics service
  console.info('[Analytics]', event, data);
}
