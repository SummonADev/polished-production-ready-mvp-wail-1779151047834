import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import { GROOMING_STYLES } from '@/lib/data';
import { loadProfile, saveAppointment } from '@/lib/storage';

const STEPS = ['Choose Style', 'Pick Date', 'Confirm'];

export default function WorkflowPage() {
  const navigate = useNavigate();
  const profile = loadProfile();
  const [step, setStep] = useState(0);
  const [selectedStyle, setSelectedStyle] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [done, setDone] = useState(false);

  const styles = GROOMING_STYLES.slice(0, 6);

  function handleConfirm() {
    if (selectedStyle && selectedDate) {
      saveAppointment({
        id: Date.now().toString(),
        service: selectedStyle,
        date: selectedDate,
        status: 'Scheduled',
        petName: profile?.petName ?? 'Pet',
      });
      setDone(true);
    }
  }

  if (done) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--color-bg, #fafafa)' }}>
        <Navbar />
        <main style={{ maxWidth: 600, margin: '4rem auto', padding: '0 1.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Booking Confirmed!</h1>
          <p style={{ color: 'var(--color-neutral-500,#71717a)', marginBottom: '2rem' }}>
            {selectedStyle} on {selectedDate}
          </p>
          <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
        </main>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg, #fafafa)' }}>
      <Navbar />
      <main style={{ maxWidth: 720, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Style Wizard</h1>
        <ProgressBar value={step + 1} max={STEPS.length} label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`} />

        <div style={{ marginTop: '2rem' }}>
          {step === 0 && (
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Choose a Grooming Style</h2>
              <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
                {styles.map((s) => (
                  <Card
                    key={s.id}
                    highlight={selectedStyle === s.name}
                    onClick={() => setSelectedStyle(s.name)}
                  >
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{s.emoji}</div>
                    <div style={{ fontWeight: 600 }}>{s.name}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-neutral-500,#71717a)', marginTop: '0.25rem' }}>{s.description}</div>
                    <div style={{ marginTop: '0.5rem' }}>
                      <Badge variant="gold">${s.price}</Badge>
                    </div>
                  </Card>
                ))}
              </div>
              <div style={{ marginTop: '1.5rem' }}>
                <Button disabled={!selectedStyle} onClick={() => setStep(1)}>Next</Button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Pick a Date</h2>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                style={{ padding: '10px 14px', border: '1.5px solid #e4e4e7', borderRadius: 8, fontSize: '1rem', width: '100%', maxWidth: 300 }}
              />
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
                <Button variant="secondary" onClick={() => setStep(0)}>Back</Button>
                <Button disabled={!selectedDate} onClick={() => setStep(2)}>Next</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Confirm Booking</h2>
              <Card>
                <p><strong>Style:</strong> {selectedStyle}</p>
                <p style={{ marginTop: '0.5rem' }}><strong>Date:</strong> {selectedDate}</p>
                <p style={{ marginTop: '0.5rem' }}><strong>Pet:</strong> {profile?.petName ?? 'N/A'}</p>
              </Card>
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
                <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
                <Button onClick={handleConfirm}>Confirm Booking</Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
