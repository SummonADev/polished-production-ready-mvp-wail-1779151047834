import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Dog } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import { saveOnboarding, trackEvent } from '@/lib/storage';
import { generateId } from '@/lib/utils';
import type { OnboardingData, UserRole, PainPoint } from '@/types';
import styles from './OnboardingPage.module.css';

const TOTAL_STEPS = 4;

type FormState = {
  name: string;
  email: string;
  role: UserRole | '';
  painPoint: PainPoint | '';
  eventDate: string;
  dogName: string;
  dogBreed: string;
  goal: string;
};

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    role: '',
    painPoint: '',
    eventDate: '',
    dogName: '',
    dogBreed: '',
    goal: '',
  });

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value });
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateStep = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (step === 1) {
      if (!form.name.trim()) errs.name = 'Your name is required.';
      if (!form.email.trim()) errs.email = 'Email is required.';
      else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) errs.email = 'Please enter a valid email.';
      if (!form.role) errs.role = 'Please select your role.';
    }
    if (step === 2) {
      if (!form.painPoint) errs.painPoint = 'Please select your biggest challenge.';
      if (!form.eventDate) errs.eventDate = 'Please enter your event date.';
    }
    if (step === 3) {
      if (!form.dogName.trim()) errs.dogName = 'Your dog\'s name is required.';
      if (!form.dogBreed.trim()) errs.dogBreed = 'Your dog\'s breed is required.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = async () => {
    if (!validateStep()) return;
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
      if (step === 1) trackEvent('signup_start', { email: form.email });
    } else {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 1000));
      const data: OnboardingData = {
        name: form.name,
        email: form.email,
        role: form.role as UserRole,
        painPoint: form.painPoint as PainPoint,
        eventDate: form.eventDate,
        dogName: form.dogName,
        dogBreed: form.dogBreed,
        goal: form.goal,
      };
      saveOnboarding(data);
      trackEvent('signup_complete', { email: form.email, role: form.role });
      setLoading(false);
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
    else navigate('/');
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <button className={styles.logoBtn} onClick={() => navigate('/')}>
            <span>🐾</span>
            <span className={styles.logoText}>Bark & Bow</span>
          </button>
        </div>

        <div className={styles.formWrapper}>
          <div className={styles.progressSection}>
            <div className={styles.stepLabel}>Step {step} of {TOTAL_STEPS}</div>
            <ProgressBar value={step} max={TOTAL_STEPS} />
          </div>

          {step === 1 && (
            <div className={styles.step}>
              <div className={styles.stepIcon}><span>👋</span></div>
              <h1 className={styles.stepTitle}>Welcome to Bark & Bow</h1>
              <p className={styles.stepSub}>Let's get your dog camera-ready. Tell us a bit about yourself first.</p>
              <div className={styles.fields}>
                <Input
                  label="Your Name"
                  name="name"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Sarah & James"
                  required
                  error={errors.name}
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="hello@example.com"
                  required
                  error={errors.email}
                />
                <Select
                  label="I am a…"
                  name="role"
                  value={form.role}
                  onChange={(e) => updateField('role', e.target.value)}
                  placeholder="Select your role"
                  required
                  error={errors.role}
                  options={[
                    { value: 'couple', label: 'Couple planning a wedding' },
                    { value: 'planner', label: 'Wedding / event planner' },
                    { value: 'other', label: 'Other' },
                  ]}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={styles.step}>
              <div className={styles.stepIcon}><span>😰</span></div>
              <h1 className={styles.stepTitle}>What's your biggest challenge?</h1>
              <p className={styles.stepSub}>We'll tailor your experience to solve what matters most.</p>
              <div className={styles.fields}>
                <div className={styles.painPointGrid}>
                  {([
                    { value: 'logistics', label: '🗓️ Day-of Logistics', desc: 'Who manages everything on the day?' },
                    { value: 'grooming', label: '✂️ Grooming & Prep', desc: 'Getting the dog ready & photo-perfect.' },
                    { value: 'behavior', label: '🐕 Dog Behavior', desc: 'Staying calm in a crowd of people.' },
                    { value: 'formalwear', label: '🎩 Finding Formalwear', desc: 'A fitted, stylish outfit that stays on.' },
                    { value: 'transport', label: '🚗 Transport', desc: 'Getting the dog to and from the venue.' },
                    { value: 'all', label: '😅 All of the Above', desc: 'The whole thing is overwhelming.' },
                  ] as { value: PainPoint; label: string; desc: string }[]).map((p) => (
                    <button
                      key={p.value}
                      type="button"
                      className={`${styles.painCard} ${form.painPoint === p.value ? styles.painCardActive : ''}`}
                      onClick={() => updateField('painPoint', p.value)}
                    >
                      <div className={styles.painLabel}>{p.label}</div>
                      <div className={styles.painDesc}>{p.desc}</div>
                    </button>
                  ))}
                </div>
                {errors.painPoint && <p className={styles.errorText}>{errors.painPoint}</p>}
                <Input
                  label="Event Date"
                  name="eventDate"
                  type="date"
                  value={form.eventDate}
                  onChange={(e) => updateField('eventDate', e.target.value)}
                  required
                  error={errors.eventDate}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className={styles.step}>
              <div className={styles.stepIcon}><Dog size={32} color="var(--color-brand-400)" /></div>
              <h1 className={styles.stepTitle}>Tell us about your dog</h1>
              <p className={styles.stepSub}>We'll use this to create a personalized style plan.</p>
              <div className={styles.fields}>
                <Input
                  label="Dog's Name"
                  name="dogName"
                  value={form.dogName}
                  onChange={(e) => updateField('dogName', e.target.value)}
                  placeholder="e.g. Winston"
                  required
                  error={errors.dogName}
                />
                <Input
                  label="Breed"
                  name="dogBreed"
                  value={form.dogBreed}
                  onChange={(e) => updateField('dogBreed', e.target.value)}
                  placeholder="e.g. Golden Retriever"
                  required
                  error={errors.dogBreed}
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className={styles.step}>
              <div className={styles.stepIcon}><span>🎯</span></div>
              <h1 className={styles.stepTitle}>One last thing…</h1>
              <p className={styles.stepSub}>What does the perfect event day look like for you and {form.dogName || 'your dog'}?</p>
              <div className={styles.fields}>
                <Textarea
                  label="Your Vision"
                  name="goal"
                  value={form.goal}
                  onChange={(e) => updateField('goal', e.target.value)}
                  placeholder={`e.g. ${form.dogName || 'My dog'} walks down the aisle with my sister, sits for photos, then heads home after cocktail hour. I want zero stress and maximum cuteness.`}
                  rows={5}
                />
                <div className={styles.packagePreview}>
                  <Badge variant="brand">Recommended</Badge>
                  <p className={styles.packagePreviewText}>
                    Based on your answers, the <strong>Premiere Paw</strong> package is likely the best fit — including a dedicated all-day handler, grooming, and photo shoot.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className={styles.actions}>
            <Button variant="secondary" onClick={handleBack}>
              <ArrowLeft size={16} /> Back
            </Button>
            <Button onClick={handleNext} loading={loading}>
              {step < TOTAL_STEPS ? 'Continue' : 'Build My Plan'}
              {step < TOTAL_STEPS ? <ArrowRight size={16} /> : null}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
