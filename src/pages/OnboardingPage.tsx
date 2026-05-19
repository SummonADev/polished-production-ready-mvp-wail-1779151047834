import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import ProgressBar from '@/components/ui/ProgressBar';
import { saveProfile } from '@/lib/storage';
import styles from './OnboardingPage.module.css';

type FormData = {
  ownerName: string;
  email: string;
  petName: string;
  breed: string;
  size: string;
  coatType: string;
  groomingFrequency: string;
  specialNeeds: string;
};

const STEPS = [
  'Your Info',
  'Pet Details',
  'Grooming Preferences',
];

const SIZE_OPTIONS = [
  { value: 'small', label: 'Small (under 20 lbs)' },
  { value: 'medium', label: 'Medium (20–50 lbs)' },
  { value: 'large', label: 'Large (50–90 lbs)' },
  { value: 'xlarge', label: 'Extra Large (90+ lbs)' },
];

const COAT_OPTIONS = [
  { value: 'short', label: 'Short / Smooth' },
  { value: 'medium', label: 'Medium' },
  { value: 'long', label: 'Long' },
  { value: 'curly', label: 'Curly / Wavy' },
  { value: 'double', label: 'Double Coat' },
  { value: 'wire', label: 'Wire / Rough' },
];

const FREQUENCY_OPTIONS = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'bimonthly', label: 'Every 6–8 weeks' },
  { value: 'quarterly', label: 'Every 3 months' },
  { value: 'asneeded', label: 'As needed' },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>({
    ownerName: '',
    email: '',
    petName: '',
    breed: '',
    size: '',
    coatType: '',
    groomingFrequency: '',
    specialNeeds: '',
  });

  const setField = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      saveProfile(form);
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const isStepValid = () => {
    if (step === 0) return form.ownerName.trim() !== '' && form.email.trim() !== '';
    if (step === 1) return form.petName.trim() !== '' && form.size !== '' && form.coatType !== '';
    return true;
  };

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.card}>
          <div className={styles.progressSection}>
            <ProgressBar value={step + 1} max={STEPS.length} label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`} />
          </div>

          {step === 0 && (
            <div className={styles.stepContent}>
              <h2 className={styles.stepTitle}>Welcome! Tell us about yourself</h2>
              <p className={styles.stepDesc}>We'll use this to personalize your grooming experience.</p>
              <div className={styles.fields}>
                <Input
                  label="Your Name"
                  name="ownerName"
                  value={form.ownerName}
                  onChange={(e) => setField('ownerName', e.target.value)}
                  placeholder="Jane Smith"
                  required
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  placeholder="jane@example.com"
                  required
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className={styles.stepContent}>
              <h2 className={styles.stepTitle}>Tell us about your pet</h2>
              <p className={styles.stepDesc}>Help us understand your furry friend's needs.</p>
              <div className={styles.fields}>
                <Input
                  label="Pet's Name"
                  name="petName"
                  value={form.petName}
                  onChange={(e) => setField('petName', e.target.value)}
                  placeholder="Buddy"
                  required
                />
                <Input
                  label="Breed"
                  name="breed"
                  value={form.breed}
                  onChange={(e) => setField('breed', e.target.value)}
                  placeholder="Golden Retriever"
                />
                <Select
                  label="Size"
                  name="size"
                  value={form.size}
                  onChange={(e) => setField('size', e.target.value)}
                  options={SIZE_OPTIONS}
                  placeholder="Select size..."
                  required
                />
                <Select
                  label="Coat Type"
                  name="coatType"
                  value={form.coatType}
                  onChange={(e) => setField('coatType', e.target.value)}
                  options={COAT_OPTIONS}
                  placeholder="Select coat type..."
                  required
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={styles.stepContent}>
              <h2 className={styles.stepTitle}>Grooming preferences</h2>
              <p className={styles.stepDesc}>Let us know how often you'd like to groom and any special considerations.</p>
              <div className={styles.fields}>
                <Select
                  label="Grooming Frequency"
                  name="groomingFrequency"
                  value={form.groomingFrequency}
                  onChange={(e) => setField('groomingFrequency', e.target.value)}
                  options={FREQUENCY_OPTIONS}
                  placeholder="Select frequency..."
                />
                <Input
                  label="Special Needs or Notes"
                  name="specialNeeds"
                  value={form.specialNeeds}
                  onChange={(e) => setField('specialNeeds', e.target.value)}
                  placeholder="Sensitive skin, anxious around clippers, etc."
                />
              </div>
            </div>
          )}

          <div className={styles.actions}>
            {step > 0 && (
              <Button variant="secondary" onClick={handleBack}>
                Back
              </Button>
            )}
            <Button
              variant="primary"
              onClick={handleNext}
              disabled={!isStepValid()}
            >
              {step === STEPS.length - 1 ? 'Finish & Go to Dashboard' : 'Continue'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
