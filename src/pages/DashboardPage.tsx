import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import { loadProfile, loadAppointments } from '@/lib/storage';

export default function DashboardPage() {
  const navigate = useNavigate();
  const profile = loadProfile();
  const appointments = loadAppointments();

  const petName = profile?.petName ?? 'Your Pet';
  const breed = profile?.breed ?? '';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg, #fafafa)' }}>
      <Navbar />
      <main style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>
            Welcome back! 🐾
          </h1>
          <p style={{ color: 'var(--color-neutral-500, #71717a)' }}>
            {petName}{breed ? ` · ${breed}` : ''}
          </p>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
          <Card>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Next Appointment</h2>
            {appointments.length > 0 ? (
              <div>
                <p style={{ fontWeight: 600 }}>{appointments[0].service}</p>
                <p style={{ color: 'var(--color-neutral-500, #71717a)', fontSize: '0.9rem' }}>{appointments[0].date}</p>
                <Badge variant="brand" style={undefined}>{appointments[0].status ?? 'Scheduled'}</Badge>
              </div>
            ) : (
              <p style={{ color: 'var(--color-neutral-500, #71717a)' }}>No upcoming appointments.</p>
            )}
          </Card>

          <Card>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Style Progress</h2>
            <ProgressBar value={65} label="Profile completion" />
            <div style={{ marginTop: '1rem' }}>
              <Button size="sm" variant="ghost" onClick={() => navigate('/workflow')}>
                Complete Style Wizard
              </Button>
            </div>
          </Card>

          <Card>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Quick Actions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Button variant="primary" size="sm" onClick={() => navigate('/workflow')}>Book Grooming</Button>
              <Button variant="secondary" size="sm" onClick={() => navigate('/workflow')}>Style Wizard</Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
