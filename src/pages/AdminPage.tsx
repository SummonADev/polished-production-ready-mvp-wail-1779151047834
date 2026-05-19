import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { loadAppointments, clearAppointments } from '@/lib/storage';

export default function AdminPage() {
  const [appointments, setAppointments] = useState(() => loadAppointments());

  function handleClear() {
    clearAppointments();
    setAppointments([]);
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg, #fafafa)' }}>
      <Navbar />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Admin Panel</h1>
          <Button variant="danger" size="sm" onClick={handleClear}>Clear All</Button>
        </div>

        {appointments.length === 0 ? (
          <Card><p style={{ color: 'var(--color-neutral-500,#71717a)' }}>No appointments found.</p></Card>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {appointments.map((appt) => (
              <Card key={appt.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ fontWeight: 600 }}>{appt.petName}</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-neutral-500,#71717a)' }}>{appt.service} · {appt.date}</p>
                  </div>
                  <Badge variant="brand">{appt.status}</Badge>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
