import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import ProgressBar from '@/components/ui/ProgressBar';
import { saveProfile } from '@/lib/storage';
import type { UserProfile } from '@/types';

const STEPS = ['About Your Pet', 'Grooming Preferences', 'Your Details'];

const SIZE_OPTIONS = [
  { value: 'small', label: 'Small (under 20 lbs)' },
  { value: 'medium', label: 'Medium (20–50 lbs)' },
  { value: 'large', label: 'Large (50–90 lbs)' },
  { value: 'extra-large', label: 'Extra Large (90+ lbs)' },
];

const COAT_OPTIONS = [
  { value: 'short', label: 'Short' },
  { value: 'medium', label: 'Medium' },
  { value: 'long', label: 'Long' },
  { value: 'curly', label: 'Curly' },
  { value: 'double', label: 'Double Coat' },
  { value: 'wire', label: 'Wire / Rough' },
];

const FREQUENCY_OPTIONS = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'biweekly', label: 'Every 2 Weeks' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'as-needed', label: 'As Needed' },
];

type FormData = {
  petName: string;
  breed: string;
  size: string;
  coatType: string;
  age: string;
  frequency: string;
  notes: string;
  ownerName: string;
  email: string;
  phone: string;
};

const INITIAL: FormData = {
  petName: '', breed: '', size: '', coatType: '', age: '',
  frequency: '', notes: '', ownerName: '', email: '', phone: '',
};

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  function handleChange(field: keyof FormData) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: '' }));
    };
  }

  function validateStep(): boolean {
    const errs: Partial<FormData> = {};
    if (step === 0) {
      if (!form.petName.trim()) errs.petName = 'Pet name is required';
      if (!form.breed.trim()) errs.breed = 'Breed is required';
      if (!form.size) errs.size = 'Please select a size';
      if (!form.coatType) errs.coatType = 'Please select a coat type';
    } else if (step === 2) {
      if (!form.ownerName.trim()) errs.ownerName = 'Your name is required';
      if (!form.email.trim()) errs.email = 'Email is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleNext() {
    if (validateStep()) setStep((s) => s + 1);
  }

  function handleSubmit() {
    if (!validateStep()) return;
    const profile: UserProfile = {
      petName: form.petName,
      breed: form.breed,
      size: form.size as UserProfile['size'],
      coatType: form.coatType as UserProfile['coatType'],
      age: form.age,
      ownerName: form.ownerName,
      email: form.email,
      phone: form.phone,
      notes: form.notes,
      frequency: form.frequency as UserProfile['frequency'],
      createdAt: new Date().toISOString(),
    };
    saveProfile(profile);
    navigate('/dashboard');
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg,#fafafa)' }}>
      <Navbar />
      <main style={{ maxWidth: 600, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>Get Started</h1>
        <p style={{ color: 'var(--color-neutral-500,#71717a)', marginBottom: '1.5rem' }}>Tell us about your pet to get personalized grooming recommendations.</p>
        <ProgressBar value={step + 1} max={STEPS.length} label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`} />

        <Card style={{ marginTop: '1.5rem' }}>
          {step === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>About Your Pet</h2>
              <Input label="Pet Name" name="petName" value={form.petName} onChange={handleChange('petName')} required error={errors.petName} placeholder="e.g. Bella" />
              <Input label="Breed" name="breed" value={form.breed} onChange={handleChange('breed')} required error={errors.breed} placeholder="e.g. Golden Retriever" />
              <Select label="Size" name="size" value={form.size} onChange={handleChange('size')} options={SIZE_OPTIONS} required error={errors.size} placeholder="Select size..." />
              <Select label="Coat Type" name="coatType" value={form.coatType} onChange={handleChange('coatType')} options={COAT_OPTIONS} required error={errors.coatType} placeholder="Select coat type..." />
              <Input label="Age" name="age" value={form.age} onChange={handleChange('age')} placeholder="e.g. 3 years" />
            </div>
          )}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Grooming Preferences</h2>
              <Select label="Grooming Frequency" name="frequency" value={form.frequency} onChange={handleChange('frequency')} options={FREQUENCY_OPTIONS} placeholder="Select frequency..." />
              <Textarea label="Special Notes" name="notes" value={form.notes} onChange={handleChange('notes')} placeholder="Any allergies, sensitivities, or special requests?" rows={4} />
            </div>
          )}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Your Details</h2>
              <Input label="Your Name" name="ownerName" value={form.ownerName} onChange={handleChange('ownerName')} required error={errors.ownerName} placeholder="Full name" />
              <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange('email')} required error={errors.email} placeholder="you@example.com" />
              <Input label="Phone (optional)" name="phone" type="tel" value={form.phone} onChange={handleChange('phone')} placeholder="+1 555 000 0000" />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
            {step > 0 ? (
              <Button variant="secondary" onClick={() => setStep((s) => s - 1)}>Back</Button>
            ) : <span />}
            {step < STEPS.length - 1 ? (
              <Button onClick={handleNext}>Next</Button>
            ) : (
              <Button onClick={handleSubmit}>Finish &amp; Go to Dashboard</Button>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
}
