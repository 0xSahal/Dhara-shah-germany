import { useEffect } from 'react';
import { Award, Clock, Lightbulb, Mail, MapPin, Phone, Trophy, Users } from 'lucide-react';

const timeline = [
  { year: '2008', text: 'Began teaching German professionally' },
  { year: '2010', text: 'Joined Goethe-Zentrum Ahmedabad as German Language Trainer' },
  { year: '2023', text: '15 years of experience milestone achieved' },
  { year: 'Dec 2023', text: 'Launched "Learn German With Dhara Shah" independently' },
  { year: '2024', text: '100+ students trained, 5-star rating maintained' },
];

const credentials = [
  'Goethe-Zentrum Alumni',
  '15+ Years Experience',
  'A1 to B2 Expert',
  "Ahmedabad's Top Rated",
];

const philosophyPoints = [
  { icon: Users, title: 'Small Batches', desc: 'More attention, deeper connection, stronger progress.' },
  { icon: Lightbulb, title: 'Interactive Methods', desc: 'Lessons that stay practical, engaging, and memorable.' },
  { icon: Trophy, title: 'Goethe-Quality', desc: 'Structured teaching with real results for Germany-bound students.' },
];

const storyParagraphs = [
  <>
    With over 15 years of experience at <strong className="text-text-dark">Goethe-Zentrum Ahmedabad</strong> - Germany&apos;s official cultural and language institute - Dhara Shah has trained hundreds of students across all proficiency levels.
  </>,
  <>
    In December 2023, she launched her own venture, <strong className="text-text-dark">&apos;Learn German With Dhara Shah,&apos;</strong> bringing her Goethe-quality teaching to smaller, more personal batches right in the heart of Satellite, Ahmedabad.
  </>,
  <>
    Her philosophy is simple: every student learns differently, and every student deserves attention. That&apos;s why she keeps batch sizes small, customises her approach for each learner, and uses modern, interactive tools to make German genuinely enjoyable to learn.
  </>,
  <>
    Her students don&apos;t just pass exams - they move to Germany for Ausbildung, university, jobs, or to reunite with their spouses. That outcome is what drives her every day.
  </>,
];

export default function About() {
  useEffect(() => {
    document.title = 'About Dhara Shah | German Language Trainer | Ex Goethe-Zentrum Ahmedabad';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-bg-light min-h-screen">
      <section
        className="relative overflow-hidden bg-primary grain-overlay"
        style={{ marginTop: '-96px', padding: '148px 0 92px' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-28 right-[-8%] h-80 w-80 rounded-full bg-secondary/12 blur-3xl" />
          <div className="absolute bottom-[-12%] left-[-8%] h-72 w-72 rounded-full bg-white/6 blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div
            className="about-hero-grid"
            style={{
              maxWidth: '1160px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.05fr) minmax(320px, 0.95fr)',
              gap: '40px',
              alignItems: 'center',
            }}
          >
            <div>
              <div className="german-accent" style={{ fontSize: '0.82rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Uber Uns
              </div>
              <h1 className="font-heading text-white" style={{ fontSize: 'clamp(2.9rem, 5.5vw, 5rem)', lineHeight: 1.04, marginBottom: '22px' }}>
                The Teacher Behind
                <br />
                Every German Success Story
              </h1>
              <p className="text-white/72" style={{ maxWidth: '700px', fontSize: '1.08rem', lineHeight: 1.85, marginBottom: '30px' }}>
                Dhara Shah | German Language Trainer | Ex Goethe-Zentrum Ahmedabad
              </p>
              <p className="text-white/68" style={{ maxWidth: '720px', fontSize: '0.98rem', lineHeight: 1.9, marginBottom: '30px' }}>
                A founder-story shaped by teaching excellence, student trust, and one clear mission: helping serious learners build a real future through German.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {credentials.map((cred) => (
                  <div
                    key={cred}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 14px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.9)',
                      fontSize: '0.86rem',
                    }}
                  >
                    <span className="text-secondary">•</span>
                    {cred}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))',
                border: '1px solid rgba(255,255,255,0.10)',
                borderRadius: '34px',
                padding: '26px',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div
                style={{
                  borderRadius: '26px',
                  overflow: 'hidden',
                  boxShadow: '0 18px 60px rgba(0,0,0,0.22)',
                  marginBottom: '20px',
                }}
              >
                <img
                  src="/images/dhara-shah.png"
                  alt="Dhara Shah — German Language Trainer with 15+ years experience"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  loading="lazy"
                />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '14px',
                }}
              >
                <div
                  style={{
                    padding: '16px',
                    borderRadius: '20px',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="text-secondary" style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
                    Experience
                  </div>
                  <div className="text-white" style={{ fontSize: '1.6rem', fontWeight: 700, lineHeight: 1 }}>
                    15+
                  </div>
                  <div className="text-white/62" style={{ fontSize: '0.82rem', marginTop: '8px' }}>
                    years teaching German
                  </div>
                </div>

                <div
                  style={{
                    padding: '16px',
                    borderRadius: '20px',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="text-secondary" style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
                    Student Trust
                  </div>
                  <div className="text-white" style={{ fontSize: '1.6rem', fontWeight: 700, lineHeight: 1 }}>
                    100+
                  </div>
                  <div className="text-white/62" style={{ fontSize: '0.82rem', marginTop: '8px' }}>
                    students trained & reviewed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white" style={{ padding: '88px 0' }}>
        <div className="container-custom">
          <div
            className="about-story-grid"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(280px, 0.9fr) minmax(0, 1.1fr)',
              gap: '34px',
              alignItems: 'start',
            }}
          >
            <div
              className="about-founder-profile"
              style={{
                position: 'sticky',
                top: '110px',
                background: 'linear-gradient(180deg, rgba(248,245,238,0.9), #fff)',
                border: '1px solid rgba(229,231,235,0.9)',
                borderRadius: '28px',
                padding: '28px',
                boxShadow: '0 18px 50px rgba(10,25,49,0.06)',
              }}
            >
              <div className="german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
                Founder Profile
              </div>
              <h2 className="font-heading text-primary" style={{ fontSize: '2.4rem', lineHeight: 1.1, marginBottom: '10px', textAlign: 'left' }}>
                Dhara Shah
              </h2>
              <p className="text-secondary" style={{ fontWeight: 600, marginBottom: '20px' }}>
                German Language Trainer & Consultant
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                {credentials.map((cred) => (
                  <div
                    key={cred}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 14px',
                      borderRadius: '18px',
                      background: '#fff',
                      border: '1px solid rgba(229,231,235,0.9)',
                      color: 'var(--color-primary)',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                    }}
                  >
                    <span className="text-secondary">•</span>
                    {cred}
                  </div>
                ))}
              </div>

              <div
                style={{
                  borderLeft: '3px solid var(--color-secondary)',
                  paddingLeft: '14px',
                }}
              >
                <p className="text-text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.8 }}>
                  Her story is rooted in consistency, discipline, and deep personal attention - the kind of teaching students remember long after the classroom.
                </p>
              </div>
            </div>

            <div
              style={{
                background: '#fff',
                border: '1px solid rgba(229,231,235,0.9)',
                borderRadius: '30px',
                padding: '34px',
                boxShadow: '0 18px 50px rgba(10,25,49,0.05)',
              }}
            >
              <div className="german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
                Her Story
              </div>
              <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)', marginBottom: '20px', textAlign: 'left' }}>
                A teaching journey shaped by trust, structure, and real outcomes
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {storyParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.95 }}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-light" style={{ padding: '32px 0 88px' }}>
        <div className="container-custom">
          <div className="text-center" style={{ maxWidth: '720px', margin: '0 auto 40px' }}>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Teaching Philosophy
            </span>
            <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
              Why students trust her teaching style
            </h2>
            <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.85 }}>
              Personal attention, modern methods, and structured Goethe-quality preparation remain the foundation of every batch.
            </p>
          </div>

          <div
            className="about-philosophy-grid"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '22px',
            }}
          >
            {philosophyPoints.map((item) => (
              <div
                key={item.title}
                style={{
                  background: '#fff',
                  border: '1px solid rgba(229,231,235,0.9)',
                  borderRadius: '26px',
                  padding: '28px',
                  textAlign: 'center',
                  boxShadow: '0 14px 40px rgba(10,25,49,0.05)',
                }}
              >
                <div
                  style={{
                    width: '62px',
                    height: '62px',
                    borderRadius: '18px',
                    background: 'rgba(200,150,12,0.10)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                  }}
                >
                  <item.icon className="text-secondary" size={26} />
                </div>
                <div className="text-primary" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>
                  {item.title}
                </div>
                <div className="text-text-muted" style={{ fontSize: '0.92rem', lineHeight: 1.75 }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white" style={{ padding: '88px 0' }}>
        <div className="container-custom">
          <div className="text-center" style={{ maxWidth: '720px', margin: '0 auto 42px' }}>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Meine Reise
            </span>
            <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
              The Journey So Far
            </h2>
            <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.85 }}>
              A teaching career built steadily over time, shaped by deep classroom experience and a long-term commitment to student success.
            </p>
          </div>

          <div
            className="about-timeline"
            style={{
              maxWidth: '980px',
              margin: '0 auto',
              position: 'relative',
            }}
          >
            <div
              className="about-timeline-line"
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                bottom: 0,
                width: '2px',
                transform: 'translateX(-50%)',
                background: 'linear-gradient(180deg, var(--color-secondary), var(--color-primary))',
              }}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className="about-timeline-item"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 80px 1fr',
                    gap: '24px',
                    alignItems: 'center',
                  }}
                >
                  <div
                    className={`about-timeline-column ${index % 2 === 0 ? 'about-timeline-column-visible' : 'about-timeline-column-hidden'}`}
                    style={{
                      justifySelf: index % 2 === 0 ? 'end' : 'stretch',
                      visibility: index % 2 === 0 ? 'visible' : 'hidden',
                      width: '100%',
                    }}
                  >
                    {index % 2 === 0 && (
                      <div
                        style={{
                          background: 'var(--color-bg-light)',
                          border: '1px solid rgba(229,231,235,0.9)',
                          borderRadius: '24px',
                          padding: '22px 24px',
                          boxShadow: '0 12px 30px rgba(10,25,49,0.05)',
                        }}
                      >
                        <div className="text-secondary font-mono" style={{ fontWeight: 700, marginBottom: '8px' }}>
                          {item.year}
                        </div>
                        <p className="text-text-dark" style={{ fontWeight: 600, lineHeight: 1.7 }}>
                          {item.text}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="about-timeline-dot" style={{ display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                    <div
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '999px',
                        background: 'var(--color-secondary)',
                        border: '4px solid #fff',
                        boxShadow: '0 0 0 1px rgba(229,231,235,0.9)',
                      }}
                    />
                  </div>

                  <div
                    className={`about-timeline-column ${index % 2 === 1 ? 'about-timeline-column-visible' : 'about-timeline-column-hidden'}`}
                    style={{
                      justifySelf: index % 2 === 1 ? 'start' : 'stretch',
                      visibility: index % 2 === 1 ? 'visible' : 'hidden',
                      width: '100%',
                    }}
                  >
                    {index % 2 === 1 && (
                      <div
                        style={{
                          background: 'var(--color-bg-light)',
                          border: '1px solid rgba(229,231,235,0.9)',
                          borderRadius: '24px',
                          padding: '22px 24px',
                          boxShadow: '0 12px 30px rgba(10,25,49,0.05)',
                        }}
                      >
                        <div className="text-secondary font-mono" style={{ fontWeight: 700, marginBottom: '8px' }}>
                          {item.year}
                        </div>
                        <p className="text-text-dark" style={{ fontWeight: 600, lineHeight: 1.7 }}>
                          {item.text}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-light" style={{ padding: '88px 0 96px' }}>
        <div className="container-custom">
          <div className="text-center" style={{ maxWidth: '720px', margin: '0 auto 40px' }}>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Unser Standort
            </span>
            <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
              Visit Our Institute
            </h2>
            <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.85 }}>
              Meet us in Satellite, Ahmedabad for a learning environment built around personal guidance, consistency, and serious German preparation.
            </p>
          </div>

          <div
            className="about-location-grid"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(320px, 0.9fr) minmax(0, 1.1fr)',
              gap: '24px',
            }}
          >
            <div
              style={{
                background: '#fff',
                border: '1px solid rgba(229,231,235,0.9)',
                borderRadius: '28px',
                padding: '28px',
                boxShadow: '0 18px 50px rgba(10,25,49,0.05)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div className="flex items-start gap-3">
                  <MapPin className="text-secondary mt-1 shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-primary">Address</div>
                    <p className="text-text-muted text-sm" style={{ lineHeight: 1.8 }}>
                      103, The Grand Monarch, Near Seema Hall,<br />
                      100 Feet Anandnagar Road, Satellite,<br />
                      Ahmedabad - 380015, Gujarat
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="text-secondary shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-primary">Phone / WhatsApp</div>
                    <a href="tel:+919998973263" className="text-text-muted text-sm no-underline hover:text-secondary">
                      +91 9998973263
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="text-secondary shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-primary">Email</div>
                    <a href="mailto:dharah2002@gmail.com" className="text-text-muted text-sm no-underline hover:text-secondary">
                      dharah2002@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="text-secondary shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-primary">Class Hours</div>
                    <p className="text-text-muted text-sm">Mon-Fri: 9:00 AM - 3:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                borderRadius: '28px',
                overflow: 'hidden',
                boxShadow: '0 18px 50px rgba(10,25,49,0.08)',
                minHeight: '420px',
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.1!2d72.5!3d23.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s=ChIJEwH8WQCFXjkRQ_7XP_PrZug!2sThe%20Grand%20Monarch!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '420px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Learn German With Dhara Shah Location"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
