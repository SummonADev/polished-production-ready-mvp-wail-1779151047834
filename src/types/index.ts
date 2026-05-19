// ============================================================
// Bark & Bow — Shared TypeScript Types
// ============================================================

export type UserRole = 'couple' | 'planner' | 'other';

export type PainPoint =
  | 'logistics'
  | 'grooming'
  | 'behavior'
  | 'formalwear'
  | 'transport'
  | 'all';

export interface OnboardingData {
  name: string;
  email: string;
  role: UserRole;
  painPoint: PainPoint;
  eventDate: string;
  dogName: string;
  dogBreed: string;
  goal: string;
}

export interface DogProfile {
  id: string;
  name: string;
  breed: string;
  weight: string;
  temperament: string;
  photoUrl: string;
}

export interface EventPackage {
  id: string;
  name: string;
  price: number;
  features: string[];
  highlight?: boolean;
}

export interface BookingOrder {
  id: string;
  userId: string;
  packageId: string;
  packageName: string;
  dogName: string;
  eventDate: string;
  status: 'pending' | 'confirmed' | 'grooming' | 'ready' | 'completed';
  createdAt: string;
  styleRecommendation: StyleRecommendation | null;
}

export interface StyleRecommendation {
  style: string;
  fabric: string;
  color: string;
  accessories: string[];
  notes: string;
  imageEmoji: string;
}

export interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  role: string;
  eventDate: string;
  message: string;
  createdAt: string;
}

export interface SurveyResponse {
  id: string;
  email: string;
  biggestChallenge: string;
  heardAbout: string;
  pricePoint: string;
  additionalNotes: string;
  createdAt: string;
}

export interface AnalyticsEvent {
  event: string;
  timestamp: string;
  data?: Record<string, string>;
}

export interface AppState {
  onboarding: OnboardingData | null;
  orders: BookingOrder[];
  waitlistEntries: WaitlistEntry[];
  surveyResponses: SurveyResponse[];
  analyticsEvents: AnalyticsEvent[];
  currentUser: OnboardingData | null;
}
