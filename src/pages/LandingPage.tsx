import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  CheckCircle,
  Star,
  ArrowRight,
  Sparkles,
  Shield,
  Camera,
  Heart,
  Scissors,
  Users,
  ChevronDown,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import { PACKAGES, TESTIMONIALS } from '@/lib/data';
import { formatCurrency, generateId } from '@/lib/utils';
import { saveWaitlistEntry, trackEvent } from '@/lib/storage';
import type { WaitlistEntry } from '@/types';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  const navigate = useNavigate();
  const [waitlistForm, setWaitlistForm] = useState({
    name: '',
    email: '',
    role: '',
    eventDate: '',
    message: '',
  });
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);
  const [waitlistLoading, setWaitlistLoading] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const handleCTAClick = () => {
    trackEvent('landing_page_cta_click');
    navigate('/onboarding');
  };

  const handleWaitlistChange = (field: string, value: string) => {
    setWaitlistForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWaitlistLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    const entry: WaitlistEntry = {
      id: generateId(),
      name: waitlistForm.name,
      email: waitlistForm.email,
      role: waitlistForm.role,
      eventDate: waitlistForm.eventDate,
      message: waitlistForm.message,
      createdAt: new Date().toISOString(),
    };
    saveWaitlistEntry(entry);
    trackEvent('waitlist_signup', { email: waitlistForm.email });
    setWaitlistLoading(false);
    setWaitlistSubmitted(true);
  };

  const faqs = [
    {
      q: 'How far in advance should I book?',
      a: 'We recommend booking at least 8–12 weeks before your event to allow time for fittings, the pre-event grooming session, and handler briefings. Peak wedding season (May–October) books up fast.',
    },
    {
      q: 'What if my dog has behavioral challenges?',
      a: 'Our handlers are certified pet behaviorists who assess every dog before the event. We\'ll provide honest guidance on what\'s realistic for your pup — our goal is a stress-free experience for everyone, including the dog.',
    },
    {
      q: 'Are you insured for event-day incidents?',
      a: 'Yes. Bark & Bow carries comprehensive event liability insurance. Our handlers are also trained in pet first aid. All clients sign a service agreement that outlines our coverage and responsibilities.',
    },
    {
      q: 'Do you travel to my venue?',
      a: 'We currently serve major metro areas and are expanding. Enter your event date and location in the waitlist form and we\'ll confirm availability for your area.',
    },
    {
      q: 'Can any breed wear the formalwear?',
      a: 'Absolutely. Every outfit is custom-made to your dog\'s exact measurements. Whether you have a Chihuahua or a Great Dane, we create something that fits perfectly and looks incredible.',
    },
  ];

  return (
    <div className={styles.page}>
      {/* Navbar */}
      <header className={styles.landingNav}>
        <div className={styles.landingNavInner}>
          <div className={styles.logoMark}>
            <span>🐾</span>
            <span className={styles.logoName}>Bark <span className={styles.amp}>&</span> Bow</span>
          </div>
          <nav className={styles.landingNavLinks}>
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#waitlist">Get Access</a>
          </nav>
          <button className={styles.navCta} onClick={handleCTAClick}>Get Started →</button>
        </div>
      </header>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <Badge variant="gold" className={styles.heroBadge}>
            <Sparkles size={12} />
            The #1 Dog Concierge for Weddings
          </Badge>
          <h1 className={styles.heroHeadline}>
            Your dog deserves<br />
            <span className={styles.heroAccent}>a standing ovation.</span>
          </h1>
          <p className={styles.heroSub}>
            Custom formalwear. Professional handlers. Grooming, photo shoots, and ceremony management.
            Bark & Bow makes your dog's wedding debut completely stress-free — for everyone.
          </p>
          <div className={styles.heroCtas}>
            <Button size="lg" onClick={handleCTAClick}>
              Plan My Dog's Look <ArrowRight size={18} />
            </Button>
            <a href="#waitlist" className={styles.heroSecondary}>Join the Waitlist</a>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>500+</span>
              <span className={styles.statLabel}>Events Completed</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>4.98★</span>
              <span className={styles.statLabel}>Average Rating</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Stress-Free Guarantee</span>
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <div className={styles.heroCardHeader}>
              <div className={styles.heroCardEmoji}>🎩</div>
              <div>
                <div className={styles.heroCardTitle}>Winston's Event Plan</div>
                <div className={styles.heroCardSub}>Golden Retriever · Estate Wedding</div>
              </div>
              <Badge variant="success">Confirmed</Badge>
            </div>
            <div className={styles.heroCardItems}>
              <div className={styles.heroCardItem}>
                <CheckCircle size={16} color="var(--color-success)" />
                <span>Black Tie Tuxedo — Fitted</span>
              </div>
              <div className={styles.heroCardItem}>
                <CheckCircle size={16} color="var(--color-success)" />
                <span>Pre-Event Grooming — Booked</span>
              </div>
              <div className={styles.heroCardItem}>
                <CheckCircle size={16} color="var(--color-success)" />
                <span>Handler Assigned: Lisa M.</span>
              </div>
              <div className={styles.heroCardItem}>
                <CheckCircle size={16} color="var(--color-success)" />
                <span>Photo Shoot — 11 AM</span>
              </div>
            </div>
            <div className={styles.heroCardFooter}>
              <span className={styles.heroCardDate}>📅 June 14, 2025 · Napa Valley</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className={styles.problem}>
        <div className={styles.container}>
          <div className={styles.problemGrid}>
            <div className={styles.problemLeft}>
              <Badge variant="neutral">The Reality</Badge>
              <h2 className={styles.sectionTitle}>A tuxedo is only 10%<br />of the problem.</h2>
              <p className={styles.sectionBody}>
                Every couple who wants their dog in the wedding faces the same nightmare: <em>who manages the dog?</em>
                Who keeps them calm, clean, and positioned perfectly? What happens after the ceremony?
              </p>
              <ul className={styles.painList}>
                {[
                  'Dog gets anxious and disrupts the ceremony',
                  'No one to manage the leash during vows',
                  'Outfit gets dirty before photos',
                  'Transportation logistics become a headache',
                  'Family member misses the ceremony managing the dog',
                ].map((p) => (
                  <li key={p} className={styles.painItem}>
                    <span className={styles.painX}>✕</span> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.problemRight}>
              <Badge variant="brand">The Bark & Bow Solution</Badge>
              <h2 className={styles.sectionTitle}>We handle the other 90%.</h2>
              <ul className={styles.solutionList}>
                {[
                  { icon: <Scissors size={20} />, title: 'Custom Formalwear', desc: 'Perfectly fitted outfit made to your dog\'s measurements and your wedding aesthetic.' },
                  { icon: <Users size={20} />, title: 'Professional Handler', desc: 'A certified pet handler manages your dog throughout the entire event day.' },
                  { icon: <Sparkles size={20} />, title: 'Pre-Event Grooming', desc: 'A grooming session timed to the event so your pup looks pristine for photos.' },
                  { icon: <Camera size={20} />, title: 'Photo Shoot', desc: 'Professional portrait session — the images you\'ll frame forever.' },
                  { icon: <Shield size={20} />, title: 'Fully Insured', desc: 'Comprehensive event liability coverage. We\'ve got you covered.' },
                ].map((s) => (
                  <li key={s.title} className={styles.solutionItem}>
                    <span className={styles.solutionIcon}>{s.icon}</span>
                    <div>
                      <div className={styles.solutionTitle}>{s.title}</div>
                      <div className={styles.solutionDesc}>{s.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className={styles.howItWorks}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <Badge variant="brand">The Process</Badge>
            <h2 className={styles.sectionTitle}>From first click to perfect moment</h2>
            <p className={styles.sectionBody}>Five steps. Zero stress. One unforgettable entrance.</p>
          </div>
          <div className={styles.steps}>
            {[
              { num: '01', title: 'Tell Us About Your Dog', desc: 'Share your dog\'s breed, temperament, and your wedding vision through our quick style quiz.' },
              { num: '02', title: 'Get Your Style Plan', desc: 'Our AI stylist generates a custom outfit recommendation in seconds — tailored to breed and theme.' },
              { num: '03', title: 'Schedule the Fitting', desc: 'We visit your home for precise measurements and a final look consultation.' },
              { num: '04', title: 'Pre-Event Grooming', desc: 'The morning of, our groomer arrives to prepare your pup perfectly for their debut.' },
              { num: '05', title: 'Seamless Event Day', desc: 'Your dedicated handler manages everything — entrance, ceremony, photos, and departure.' },
            ].map((step) => (
              <div key={step.num} className={styles.step}>
                <div className={styles.stepNum}>{step.num}</div>
                <div className={styles.stepTitle}>{step.title}</div>
                <div className={styles.stepDesc}>{step.desc}</div>
              </div>
            ))}
          </div>
          <div className={styles.howItWorksCta}>
            <Button size="lg" onClick={handleCTAClick}>
              Start My Style Plan <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={styles.pricing}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <Badge variant="gold">Transparent Pricing</Badge>
            <h2 className={styles.sectionTitle}>One price. Zero surprises.</h2>
            <p className={styles.sectionBody}>All packages include custom formalwear, grooming, and a professional handler. No hidden fees.</p>
          </div>
          <div className={styles.pricingGrid}>
            {PACKAGES.map((pkg) => (
              <Card key={pkg.id} highlight={pkg.highlight} className={pkg.highlight ? styles.pricingCardHighlight : styles.pricingCard}>
                {pkg.highlight && (
                  <div className={styles.popularBadge}>
                    <Star size={12} fill="currentColor" /> Most Popular
                  </div>
                )}
                <div className={styles.pkgName}>{pkg.name}</div>
                <div className={styles.pkgPrice}>
                  {formatCurrency(pkg.price)}
                  <span className={styles.pkgPriceUnit}>/event</span>
                </div>
                <ul className={styles.pkgFeatures}>
                  {pkg.features.map((f) => (
                    <li key={f} className={styles.pkgFeature}>
                      <CheckCircle size={16} color="var(--color-brand-400)" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={pkg.highlight ? 'primary' : 'ghost'}
                  fullWidth
                  onClick={handleCTAClick}
                >
                  Book {pkg.name}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <Badge variant="gold">Social Proof</Badge>
            <h2 className={styles.sectionTitle}>Stories that make you smile</h2>
          </div>
          <div className={styles.testimonialsGrid}>
            {TESTIMONIALS.map((t, i) => (
              <Card key={i}>
                <div className={styles.stars}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} fill="var(--color-gold-400)" color="var(--color-gold-400)" />
                  ))}
                </div>
                <p className={styles.testimonialQuote}>"{t.quote}"</p>
                <div className={styles.testimonialAuthor}>
                  <Heart size={14} color="var(--color-brand-400)" />
                  <div>
                    <div className={styles.authorName}>{t.author}</div>
                    <div className={styles.authorEvent}>{t.event}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className={styles.waitlist}>
        <div className={styles.container}>
          <div className={styles.waitlistInner}>
            <div className={styles.waitlistLeft}>
              <Badge variant="brand">Early Access</Badge>
              <h2 className={styles.sectionTitle}>Join the waitlist.<br />Launch pricing available now.</h2>
              <p className={styles.sectionBody}>
                We're launching city by city. Reserve your spot now to lock in founding member pricing and get first access in your area.
              </p>
              <div className={styles.waitlistBenefits}>
                {[
                  '20% off your first event package',
                  'Priority booking for peak wedding season',
                  'Free design consultation ($200 value)',
                ].map((b) => (
                  <div key={b} className={styles.benefit}>
                    <CheckCircle size={16} color="var(--color-brand-400)" /> {b}
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.waitlistRight}>
              {waitlistSubmitted ? (
                <Card className={styles.successCard}>
                  <div className={styles.successEmoji}>🎉</div>
                  <h3 className={styles.successTitle}>You're on the list!</h3>
                  <p className={styles.successBody}>
                    We'll reach out as soon as we launch in your area. Expect something special in your inbox.
                  </p>
                </Card>
              ) : (
                <Card>
                  <form onSubmit={handleWaitlistSubmit} className={styles.waitlistForm}>
                    <h3 className={styles.formTitle}>Reserve Your Spot</h3>
                    <Input
                      label="Full Name"
                      name="waitlist_name"
                      value={waitlistForm.name}
                      onChange={(e) => handleWaitlistChange('name', e.target.value)}
                      placeholder="Sarah & James"
                      required
                    />
                    <Input
                      label="Email Address"
                      name="waitlist_email"
                      type="email"
                      value={waitlistForm.email}
                      onChange={(e) => handleWaitlistChange('email', e.target.value)}
                      placeholder="hello@example.com"
                      required
                    />
                    <Select
                      label="I am a…"
                      name="waitlist_role"
                      value={waitlistForm.role}
                      onChange={(e) => handleWaitlistChange('role', e.target.value)}
                      placeholder="Select your role"
                      options={[
                        { value: 'couple', label: 'Couple planning a wedding' },
                        { value: 'planner', label: 'Wedding / event planner' },
                        { value: 'other', label: 'Other' },
                      ]}
                    />
                    <Input
                      label="Event Date (approximate)"
                      name="waitlist_date"
                      type="date"
                      value={waitlistForm.eventDate}
                      onChange={(e) => handleWaitlistChange('eventDate', e.target.value)}
                    />
                    <Textarea
                      label="Tell us about your dog"
                      name="waitlist_message"
                      value={waitlistForm.message}
                      onChange={(e) => handleWaitlistChange('message', e.target.value)}
                      placeholder="Breed, temperament, your vision for the day..."
                      rows={3}
                    />
                    <Button type="submit" fullWidth loading={waitlistLoading} size="lg">
                      Join the Waitlist
                    </Button>
                  </form>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Frequently asked questions</h2>
          </div>
          <div className={styles.faqList}>
            {faqs.map((f, i) => (
              <div key={i} className={styles.faqItem}>
                <button
                  className={styles.faqQ}
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  aria-expanded={faqOpen === i}
                >
                  {f.q}
                  <ChevronDown
                    size={18}
                    className={faqOpen === i ? styles.chevronOpen : styles.chevron}
                  />
                </button>
                {faqOpen === i && <div className={styles.faqA}>{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerInner}>
            <div className={styles.footerLogo}>
              <span>🐾</span>
              <span>Bark & Bow</span>
            </div>
            <p className={styles.footerTagline}>
              The complete best dog experience.
            </p>
            <div className={styles.footerLinks}>
              <a href="#how-it-works">How It Works</a>
              <a href="#pricing">Pricing</a>
              <a href="#waitlist">Waitlist</a>
              <button onClick={() => navigate('/admin')} className={styles.adminLink}>Admin</button>
            </div>
            <p className={styles.footerCopy}>© 2025 Bark & Bow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
