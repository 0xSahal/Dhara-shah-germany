import { useEffect } from 'react';
import { CheckCircle, Clock, Mail, MapPin, MessageCircle, Phone, Sun, Sunrise } from 'lucide-react';

const batches = [
  {
    id: 'morning',
    icon: Sunrise,
    title: 'Morning Batch',
    gradient: 'linear-gradient(135deg, #f59e0b, #fb923c)',
    time: '9:00 AM - 11:00 AM',
    days: 'Monday to Friday',
    levels: 'A1, A2, B1, B2',
    mode: 'Offline + Online',
    seats: 'Limited',
    note: 'Ideal for students and early-day learners who want a consistent routine.',
    cta: 'Reserve My Seat - Morning',
  },
  {
    id: 'afternoon',
    icon: Sun,
    title: 'Afternoon Batch',
    gradient: 'linear-gradient(135deg, #38bdf8, #2563eb)',
    time: '1:00 PM - 3:00 PM',
    days: 'Monday to Friday',
    levels: 'A1, A2, B1, B2',
    mode: 'Offline + Online',
    seats: 'Limited',
    note: 'A flexible afternoon option for learners balancing studies, work, or home schedules.',
    cta: 'Reserve My Seat - Afternoon',
  },
];

const supportCards = [
  {
    icon: MapPin,
    title: 'Location',
    content:
      '103, The Grand Monarch, Near Seema Hall, 100 Feet Anandnagar Road, Satellite, Ahmedabad - 380015',
  },
  {
    icon: Phone,
    title: 'Call / WhatsApp',
    content: '+91 9998973263',
    href: 'tel:+919998973263',
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'dharah2002@gmail.com',
    href: 'mailto:dharah2002@gmail.com',
  },
];

function BatchCard({ batch, onOpenDemo }) {
  const Icon = batch.icon;

  return (
    <article
      style={{
        background: '#fff',
        border: '1px solid rgba(229,231,235,0.9)',
        borderRadius: '28px',
        overflow: 'hidden',
        boxShadow: '0 18px 50px rgba(10,25,49,0.06)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <div
        style={{
          background: batch.gradient,
          color: '#fff',
          padding: '28px',
          textAlign: 'center',
        }}
      >
        <Icon size={40} style={{ margin: '0 auto 12px' }} />
        <h3 className="font-heading" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '8px' }}>
          {batch.title}
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.84)', fontSize: '0.95rem' }}>{batch.note}</p>
      </div>

      <div style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '22px', flex: 1 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            padding: '12px 16px',
            borderRadius: '999px',
            background: 'var(--color-bg-light)',
            border: '1px solid rgba(229,231,235,0.9)',
            color: 'var(--color-primary)',
            fontSize: '0.9rem',
            fontWeight: 700,
          }}
        >
          <Clock size={16} className="text-secondary" />
          {batch.time}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { label: 'Days', value: batch.days },
            { label: 'Time', value: batch.time },
            { label: 'Levels', value: batch.levels },
            { label: 'Mode', value: batch.mode },
            { label: 'Seats', value: batch.seats, accent: true },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '16px',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: item.label === 'Seats' ? 'none' : '1px solid rgba(229,231,235,0.9)',
              }}
            >
              <span className="text-text-muted" style={{ fontSize: '0.9rem' }}>
                {item.label}
              </span>
              <span
                className={item.accent ? 'text-accent' : 'text-primary'}
                style={{ fontWeight: 700, fontSize: '0.95rem', textAlign: 'right' }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <button onClick={onOpenDemo} className="btn-gold" style={{ marginTop: 'auto', justifyContent: 'center', width: '100%' }}>
          {batch.cta}
        </button>
      </div>
    </article>
  );
}

export default function Batches({ onOpenDemo }) {
  useEffect(() => {
    document.title = 'Batch Timings | German Classes Ahmedabad | Dhara Shah';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-bg-light min-h-screen">
      <section
        className="relative overflow-hidden bg-primary grain-overlay"
        style={{ marginTop: '-96px', padding: '148px 0 92px' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-secondary/12 blur-3xl" />
          <div className="absolute bottom-[-12%] left-[-8%] h-72 w-72 rounded-full bg-white/6 blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div
            className="batches-hero-grid"
            style={{
              maxWidth: '1140px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.05fr) minmax(320px, 0.95fr)',
              gap: '38px',
              alignItems: 'center',
            }}
          >
            <div>
              <div className="german-accent" style={{ fontSize: '0.82rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Kurszeiten
              </div>
              <h1 className="font-heading text-white" style={{ fontSize: 'clamp(3rem, 5.6vw, 5rem)', lineHeight: 1.04, marginBottom: '22px' }}>
                Join a Batch
                <br />
                <span className="text-secondary">That Fits Your Schedule</span>
              </h1>
              <p className="text-white/72" style={{ maxWidth: '700px', fontSize: '1.06rem', lineHeight: 1.88, marginBottom: '30px' }}>
                Small batches, flexible timings, and a structured weekly routine. Morning or afternoon - choose the schedule that fits your pace and lifestyle.
              </p>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '26px' }}>
                <a href="#batch-offers" className="btn-gold">
                  Explore Batch Options
                </a>
                <a
                  href="https://wa.me/919998973263?text=Hi%2C%20I%20need%20a%20custom%20batch%20timing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Ask for Custom Timing
                </a>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {[
                  'Morning and afternoon options',
                  'Small batches and limited seats',
                  'Offline + online learning support',
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 14px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.88)',
                      fontSize: '0.86rem',
                    }}
                  >
                    <span className="text-secondary">•</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))',
                border: '1px solid rgba(255,255,255,0.10)',
                borderRadius: '32px',
                padding: '28px',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="german-accent" style={{ fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>
                Schedule Snapshot
              </div>
              <div style={{ display: 'grid', gap: '14px' }}>
                {batches.map((batch) => (
                  <div
                    key={batch.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '64px 1fr auto',
                      gap: '14px',
                      alignItems: 'center',
                      padding: '14px',
                      borderRadius: '22px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '18px',
                        background: 'rgba(255,255,255,0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-secondary)',
                      }}
                    >
                      <batch.icon size={26} />
                    </div>
                    <div>
                      <div className="text-white" style={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>
                        {batch.title}
                      </div>
                      <div className="text-white/60" style={{ fontSize: '0.82rem', marginTop: '4px' }}>
                        {batch.days}
                      </div>
                    </div>
                    <div className="text-secondary" style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                      {batch.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="batch-offers" className="bg-white" style={{ padding: '88px 0 56px' }}>
        <div className="container-custom">
          <div className="text-center" style={{ maxWidth: '760px', margin: '0 auto 44px' }}>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Batch Offers
            </span>
            <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.3rem, 4vw, 3.8rem)' }}>
              Choose the schedule that works for you
            </h2>
            <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.9 }}>
              Both batches are designed for serious learners who want a consistent weekly rhythm, structured teaching, and personal attention.
            </p>
          </div>

          <div
            className="batches-card-grid"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '28px',
            }}
          >
            {batches.map((batch) => (
              <BatchCard key={batch.id} batch={batch} onOpenDemo={onOpenDemo} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-light" style={{ padding: '32px 0 88px' }}>
        <div className="container-custom">
          <div
            className="batches-support-grid"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.1fr) minmax(280px, 0.9fr)',
              gap: '28px',
              alignItems: 'start',
            }}
          >
            <div>
              <div style={{ maxWidth: '700px', marginBottom: '28px' }}>
                <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  Convenience
                </span>
                <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)', textAlign: 'left' }}>
                  Everything you need before reserving your seat
                </h2>
                <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.85 }}>
                  Clear location, direct contact, and simple communication channels - so you can confirm your preferred timing without friction.
                </p>
              </div>

              <div
                className="batches-info-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '18px',
                }}
              >
                {supportCards.map((card) => (
                  <div
                    key={card.title}
                    style={{
                      background: '#fff',
                      border: '1px solid rgba(229,231,235,0.9)',
                      borderRadius: '24px',
                      padding: '24px',
                      boxShadow: '0 14px 40px rgba(10,25,49,0.05)',
                      textAlign: 'center',
                    }}
                  >
                    <card.icon className="mx-auto mb-3 text-secondary" size={24} />
                    <h3 className="text-primary" style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '8px' }}>
                      {card.title}
                    </h3>
                    {card.href ? (
                      <a href={card.href} className="text-text-muted text-sm no-underline hover:text-secondary" style={{ lineHeight: 1.7 }}>
                        {card.content}
                      </a>
                    ) : (
                      <p className="text-text-muted text-sm" style={{ lineHeight: 1.75 }}>
                        {card.content}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'var(--color-primary)',
                color: '#fff',
                borderRadius: '30px',
                padding: '30px',
                boxShadow: '0 24px 60px rgba(10,25,49,0.14)',
              }}
            >
              <div className="german-accent" style={{ fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
                Need Flexibility?
              </div>
              <h3 className="font-heading text-white" style={{ fontSize: '2rem', lineHeight: 1.12, marginBottom: '12px' }}>
                Need a custom timing?
              </h3>
              <p className="text-white/72" style={{ fontSize: '0.95rem', lineHeight: 1.85, marginBottom: '22px' }}>
                Can&apos;t find a suitable time? Contact us - we may be able to arrange a custom slot based on level, demand, and seat availability.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                {[
                  'Talk to us directly on WhatsApp',
                  'Ask about custom slots and availability',
                  'Get clarity before you commit',
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 14px',
                      borderRadius: '18px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      fontSize: '0.9rem',
                    }}
                  >
                    <CheckCircle size={16} className="text-secondary shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/919998973263?text=Hi%2C%20I%20need%20a%20custom%20batch%20timing."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <MessageCircle size={18} /> Contact for Custom Timing
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
