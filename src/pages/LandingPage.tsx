import { useNavigate } from 'react-router-dom';
import { Star, Shield, Clock, Heart, ChevronDown, ChevronUp, Scissors, Sparkles, Award } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { REVIEWS, FAQS, PRICING_TIERS, GROOMING_STYLES } from '@/lib/data';
import { useState } from 'react';

export default function LandingPage() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const features = [
    { icon: <Scissors size={24} />, title: 'Expert Stylists', desc: 'Certified groomers with 5+ years experience.' },
    { icon: <Shield size={24} />, title: 'Safe & Gentle', desc: 'Pet-safe products and calm handling techniques.' },
    { icon: <Clock size={24} />, title: 'On-Time Service', desc: 'We respect your schedule, every visit.' },
    { icon: <Heart size={24} />, title: 'With Love', desc: 'Every pet treated like our own.' },
    { icon: <Sparkles size={24} />, title: 'Premium Finish', desc: 'Salon-quality results at competitive prices.' },
    { icon: <Award size={24} />, title: 'Award Winning', desc: 'Best grooming salon 3 years running.' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <Navbar />

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #fdf4ff 0%, #faf5ff 50%, #f0f9ff 100%)',
        padding: '5rem 1.5rem 4rem',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <Badge variant="brand" style={undefined}>🐾 Premium Pet Grooming</Badge>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            margin: '1.25rem 0 1rem',
            letterSpacing: '-0.03em',
          }}>
            Your Pet Deserves to Look{' '}
            <span style={{ color: 'var(--color-brand-500, #a21caf)' }}>Pawsome</span>
          </h1>
          <p style={{ fontSize: '1.175rem', color: 'var(--color-neutral-600, #52525b)', marginBottom: '2rem', lineHeight: 1.7 }}>
            Professional grooming tailored to your furry friend. From bath & brush to full styling — we've got every tail wagging.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button size="lg" onClick={() => navigate('/onboarding')}>Book Your Session</Button>
            <Button size="lg" variant="secondary" onClick={() => {
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
            }}>See Services</Button>
          </div>
          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[['500+', 'Happy Pets'], ['4.9★', 'Rating'], ['3x', 'Award Winner']].map(([val, lbl]) => (
              <div key={lbl} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-brand-600, #86198f)' }}>{val}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-neutral-500, #71717a)' }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '4rem 1.5rem', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Why Choose Bark &amp; Bow?</h2>
        <p style={{ textAlign: 'center', color: 'var(--color-neutral-500,#71717a)', marginBottom: '2.5rem' }}>We put your pet first — always.</p>
        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
          {features.map((f) => (
            <Card key={f.title}>
              <div style={{ color: 'var(--color-brand-500, #a21caf)', marginBottom: '0.75rem' }}>{f.icon}</div>
              <h3 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{f.title}</h3>
              <p style={{ color: 'var(--color-neutral-500,#71717a)', fontSize: '0.9rem' }}>{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" style={{ padding: '4rem 1.5rem', background: 'var(--color-neutral-50, #fafafa)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Our Services</h2>
          <p style={{ textAlign: 'center', color: 'var(--color-neutral-500,#71717a)', marginBottom: '2.5rem' }}>Hand-crafted grooming experiences for every breed.</p>
          <div style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
            {GROOMING_STYLES.map((s) => (
              <Card key={s.id}>
                <div style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>{s.emoji}</div>
                <h3 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{s.name}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-neutral-500,#71717a)', marginBottom: '0.75rem' }}>{s.description}</p>
                <Badge variant="gold">${s.price}</Badge>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '4rem 1.5rem', maxWidth: 1000, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Simple Pricing</h2>
        <p style={{ textAlign: 'center', color: 'var(--color-neutral-500,#71717a)', marginBottom: '2.5rem' }}>No hidden fees. Just happy pets.</p>
        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
          {PRICING_TIERS.map((tier) => (
            <Card key={tier.name} highlight={tier.highlighted}>
              {tier.highlighted && <Badge variant="brand" style={undefined}>Most Popular</Badge>}
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0.75rem 0 0.25rem' }}>{tier.name}</h3>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-brand-500,#a21caf)', marginBottom: '0.5rem' }}>
                ${tier.price}<span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--color-neutral-500,#71717a)' }}>/visit</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-neutral-600,#52525b)', marginBottom: '1rem' }}>{tier.description}</p>
              <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {tier.features.map((f) => (
                  <li key={f} style={{ fontSize: '0.875rem', color: 'var(--color-neutral-700,#3f3f46)' }}>{f}</li>
                ))}
              </ul>
              <div style={{ marginTop: '1.25rem' }}>
                <Button fullWidth onClick={() => navigate('/onboarding')} variant={tier.highlighted ? 'primary' : 'secondary'}>
                  Get Started
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section style={{ padding: '4rem 1.5rem', background: 'var(--color-neutral-50,#fafafa)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>What Pet Parents Say</h2>
          <p style={{ textAlign: 'center', color: 'var(--color-neutral-500,#71717a)', marginBottom: '2.5rem' }}>Trusted by hundreds of happy pets.</p>
          <div style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {REVIEWS.map((r) => (
              <Card key={r.id}>
                <div style={{ display: 'flex', gap: '2px', marginBottom: '0.5rem' }}>
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-neutral-700,#3f3f46)', marginBottom: '0.75rem', fontStyle: 'italic' }}>&#34;{r.text}&#34;</p>
                <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{r.author}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-neutral-500,#71717a)' }}>{r.petName} · {r.service}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '4rem 1.5rem', maxWidth: 720, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Frequently Asked Questions</h2>
        <p style={{ textAlign: 'center', color: 'var(--color-neutral-500,#71717a)', marginBottom: '2.5rem' }}>Everything you need to know.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {FAQS.map((faq, i) => (
            <Card key={i}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{
                  width: '100%', display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer',
                  fontWeight: 600, fontSize: '1rem', textAlign: 'left', padding: 0,
                  color: 'var(--color-text, #18181b)',
                }}
              >
                {faq.question}
                {openFaq === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {openFaq === i && (
                <p style={{ marginTop: '0.75rem', color: 'var(--color-neutral-600,#52525b)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  {faq.answer}
                </p>
              )}
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '4rem 1.5rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #fdf4ff 0%, #faf5ff 100%)',
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem' }}>Ready to Treat Your Pet?</h2>
        <p style={{ color: 'var(--color-neutral-500,#71717a)', marginBottom: '2rem', fontSize: '1.1rem' }}>
          Book a session today and let us handle the pampering.
        </p>
        <Button size="lg" onClick={() => navigate('/onboarding')}>Book Now — It&#39;s Free</Button>
      </section>

      <footer style={{ padding: '2rem 1.5rem', textAlign: 'center', borderTop: '1px solid var(--color-border,#e4e4e7)', color: 'var(--color-neutral-400,#a1a1aa)', fontSize: '0.875rem' }}>
        © {new Date().getFullYear()} Bark &amp; Bow. All rights reserved.
      </footer>
    </div>
  );
}
