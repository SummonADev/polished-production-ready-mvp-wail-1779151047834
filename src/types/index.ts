export type PetSize = 'small' | 'medium' | 'large' | 'extra-large';
export type CoatType = 'short' | 'medium' | 'long' | 'curly' | 'double' | 'wire';
export type ServiceFrequency = 'weekly' | 'biweekly' | 'monthly' | 'quarterly' | 'as-needed';

export interface UserProfile {
  petName: string;
  breed: string;
  size: PetSize;
  coatType: CoatType;
  age: string;
  ownerName: string;
  email: string;
  phone?: string;
  notes?: string;
  frequency?: ServiceFrequency;
  createdAt: string;
}

export interface Appointment {
  id: string;
  service: string;
  date: string;
  status: string;
  petName: string;
}

export interface GroomingStyle {
  id: string;
  name: string;
  emoji: string;
  description: string;
  price: number;
  suitableFor: string[];
  duration: number;
}

export interface Review {
  id: string;
  author: string;
  petName: string;
  rating: number;
  text: string;
  service: string;
  date: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface PricingTier {
  name: string;
  price: number;
  description: string;
  features: string[];
  highlighted?: boolean;
}
