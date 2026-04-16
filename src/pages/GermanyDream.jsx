import { useEffect } from 'react';
import { ArrowRight, CheckCircle, GraduationCap, Heart, Phone, Sparkles, Wrench } from 'lucide-react';

const services = [
  {
    icon: Wrench,
    emoji: '🔧',
    title: 'Ausbildung (Vocational Training)',
    desc: "Germany's Ausbildung is a paid apprenticeship program where you earn a salary while learning a skilled trade. Dhara Ma'am provides FREE guidance on eligibility, application, German language requirements, and preparation.",
    requirements: 'Min. B2 German | Relevant field interest',
    cta: 'Get Free Ausbildung Guidance',
    color: 'var(--color-a1)',
    shortLabel: 'Earn while you learn',
  },
  {
    icon: GraduationCap,
    emoji: '🎓',
    title: 'Student Visa (University Admission)',
    desc: 'Study at world-class German public universities - many offer zero tuition fees. Get guidance on language requirements, blocked account, APS certificate, and visa documentation.',
    requirements: 'B1/B2 German | Motivation letter',
    cta: 'Get Free Student Visa Guidance',
    color: 'var(--color-b1)',
    shortLabel: 'Academic pathway',
  },
  {
    icon: Sparkles,
    emoji: '🌟',
    title: 'Opportunity Card (Chancenkarte)',
    desc: "Germany's new points-based immigration card allows skilled professionals to move to Germany and find employment on arrival - even without a job offer in hand.",
    requirements: 'B1 German | Qualification check',
    cta: 'Check Your Eligibility',
    color: 'var(--color-secondary)',
    shortLabel: 'Flexible migration route',
  },
  {
    icon: Heart,
    emoji: '💑',
    title: 'Spouse Visa',
    desc: "Reunite with your partner in Germany. Spouse visa for Germany requires A1 German proficiency (rising to A2). Dhara Ma'am helps you prepare efficiently and with confidence.",
    requirements: 'A1 German minimum',
    cta: 'Start Spouse Visa Prep',
    color: 'var(--color-accent)',
    shortLabel: 'Family reunification',
  },
];

const roadmapSteps = [
  {
    number: '01',
    title: 'Choose your Germany pathway',
    desc: 'Identify whether Ausbildung, higher education, Opportunity Card, or spouse visa is the right route based on your background and goals.',
  },
  {
    number: '02',
    title: 'Match your language level',
    desc: 'Understand what level of German is required and how to prepare efficiently for the relevant pathway and visa process.',
  },
  {
    number: '03',
    title: 'Plan documents and readiness',
    desc: 'Get clarity on documentation, timelines, and what needs to be prepared before applications begin.',
  },
  {
    number: '04',
    title: 'Move forward with confidence',
    desc: 'Use structured guidance to avoid confusion, reduce delays, and take the next step toward Germany with a clear plan.',
  },
];

export default function GermanyDream() {
  useEffect(() => {
    document.title = 'Germany Visa & Ausbildung Consultancy Ahmedabad | Free Guidance';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-bg-light min-h-screen">
      <section
        className="relative overflow-hidden bg-primary grain-overlay"
        style={{ marginTop: '-96px', padding: '148px 0 96px' }}
      >
        <div className="absolute inset-0">
          <img src="/images/germany-dream.png" alt="" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-primary/88" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-secondary/12 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-8%] h-72 w-72 rounded-full bg-white/6 blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div
            className="germany-hero-grid"
            style={{
              maxWidth: '1160px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.08fr) minmax(320px, 0.92fr)',
              gap: '38px',
              alignItems: 'center',
            }}
          >
            <div>
              <div className="german-accent" style={{ fontSize: '0.82rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Ihr Deutschland-Traum
              </div>
              <h1 className="font-heading text-white" style={{ fontSize: 'clamp(3rem, 5.8vw, 5.3rem)', lineHeight: 1.03, marginBottom: '22px' }}>
                Your Dream of Germany -
                <br />
                <span className="text-secondary">We&apos;ll Help You Get There</span>
              </h1>
              <p className="text-white/72" style={{ maxWidth: '720px', fontSize: '1.08rem', lineHeight: 1.88, marginBottom: '30px' }}>
                Free consultancy for Germany-bound students and professionals. Ausbildung. Student Visa. Opportunity Card. Spouse Visa. Clear guidance, right pathway, and no unnecessary confusion.
              </p>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '28px' }}>
                <a
                  href="https://wa.me/919998973263?text=Hi%2C%20I%20want%20to%20book%20a%20free%20consultation%20call."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  Book a Free Consultation
                </a>
                <a href="#germany-services" className="btn-outline">
                  Explore Pathways
                </a>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {[
                  '100% free consultancy',
                  'Language + pathway clarity',
                  'Guidance for serious Germany aspirants',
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
                Germany Roadmap
              </div>
              <div style={{ display: 'grid', gap: '14px' }}>
                {roadmapSteps.map((step) => (
                  <div
                    key={step.number}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '58px 1fr',
                      gap: '14px',
                      alignItems: 'start',
                      padding: '14px',
                      borderRadius: '22px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '16px',
                        background: 'rgba(255,255,255,0.12)',
                        color: 'var(--color-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                      }}
                    >
                      {step.number}
                    </div>
                    <div>
                      <div className="text-white" style={{ fontWeight: 700, fontSize: '0.98rem', marginBottom: '4px' }}>
                        {step.title}
                      </div>
                      <div className="text-white/62" style={{ fontSize: '0.84rem', lineHeight: 1.7 }}>
                        {step.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white" style={{ padding: '88px 0 56px' }}>
        <div className="container-custom">
          <div className="text-center" style={{ maxWidth: '760px', margin: '0 auto 42px' }}>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Opportunity Roadmap
            </span>
            <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.3rem, 4vw, 3.8rem)' }}>
              Choose the pathway that fits your Germany plan
            </h2>
            <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.9 }}>
              Whether your goal is study, work, vocational training, or family reunification, the right path starts with the right guidance.
            </p>
          </div>

          <div
            className="germany-roadmap-grid"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '22px',
            }}
          >
            {services.map((service) => (
              <div
                key={service.title}
                style={{
                  background: '#fff',
                  border: '1px solid rgba(229,231,235,0.9)',
                  borderRadius: '26px',
                  padding: '28px 22px',
                  textAlign: 'center',
                  boxShadow: '0 12px 40px rgba(10,25,49,0.05)',
                }}
              >
                <div
                  style={{
                    width: '66px',
                    height: '66px',
                    borderRadius: '18px',
                    margin: '0 auto 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `${service.color}20`,
                    color: service.color,
                    fontSize: '1.5rem',
                    boxShadow: `0 14px 30px -14px ${service.color}`,
                  }}
                >
                  {service.emoji}
                </div>
                <div className="text-primary" style={{ fontWeight: 700, fontSize: '1.08rem', lineHeight: 1.35, marginBottom: '8px' }}>
                  {service.shortLabel}
                </div>
                <div className="text-text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
                  {service.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-light" style={{ padding: '32px 0 88px' }}>
        <div className="container-custom">
          <div
            className="germany-trust-grid"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(280px, 0.9fr) minmax(0, 1.1fr)',
              gap: '28px',
              alignItems: 'start',
            }}
          >
            <div
              style={{
                background: 'linear-gradient(180deg, rgba(248,245,238,0.95), #fff)',
                border: '1px solid rgba(229,231,235,0.9)',
                borderRadius: '28px',
                padding: '28px',
                boxShadow: '0 18px 50px rgba(10,25,49,0.05)',
              }}
            >
              <div className="german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
                Why Guidance Matters
              </div>
              <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', lineHeight: 1.1, marginBottom: '14px', textAlign: 'left' }}>
                A better pathway starts with clarity
              </h2>
              <p className="text-text-muted" style={{ fontSize: '0.98rem', lineHeight: 1.9, marginBottom: '18px' }}>
                Germany-bound students often know the destination, but not the exact route. The real value of consultancy is helping you avoid confusion, missed requirements, and wasted time.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'Know which route fits your current profile',
                  'Understand realistic German language requirements',
                  'Move ahead with fewer mistakes and delays',
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 14px',
                      borderRadius: '18px',
                      background: '#fff',
                      border: '1px solid rgba(229,231,235,0.9)',
                      color: 'var(--color-primary)',
                      fontSize: '0.92rem',
                      fontWeight: 600,
                    }}
                  >
                    <CheckCircle size={16} className="text-secondary" />
                    {item}
                  </div>
                ))}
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
                Consultancy Promise
              </div>
              <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)', marginBottom: '18px', textAlign: 'left' }}>
                Practical support for serious Germany aspirants
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.9 }}>
                  This page is not just about visa names or pathways. It is about giving students a clearer, more confident starting point for one of the biggest decisions of their life.
                </p>
                <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.9 }}>
                  Whether you are aiming for university, vocational training, job opportunities, or family reunification, the first step is understanding what Germany expects from you and how to prepare properly.
                </p>
                <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.9 }}>
                  Dhara Ma&apos;am offers free guidance so students can move forward with more clarity, stronger language planning, and a more realistic sense of what comes next.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="germany-services" className="bg-white" style={{ padding: '88px 0' }}>
        <div className="container-custom">
          <div className="text-center" style={{ maxWidth: '760px', margin: '0 auto 46px' }}>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Guidance Tracks
            </span>
            <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.3rem, 4vw, 3.8rem)' }}>
              Explore Germany guidance services
            </h2>
            <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.9 }}>
              Each track keeps the same promise: honest guidance, better preparation, and a clearer next step toward Germany.
            </p>
          </div>

          <div
            className="germany-service-grid"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '28px',
            }}
          >
            {services.map((service) => (
              <div
                key={service.title}
                style={{
                  background: '#fff',
                  border: '1px solid rgba(229,231,235,0.9)',
                  borderRadius: '28px',
                  padding: '30px',
                  boxShadow: '0 18px 50px rgba(10,25,49,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px',
                  height: '100%',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '18px', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: '68px',
                      height: '68px',
                      borderRadius: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: `${service.color}20`,
                      color: service.color,
                      boxShadow: `0 16px 34px -16px ${service.color}`,
                      fontSize: '1.6rem',
                      flexShrink: 0,
                    }}
                  >
                    {service.emoji}
                  </div>
                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: '999px',
                      background: 'rgba(200,150,12,0.10)',
                      color: 'var(--color-secondary)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                    }}
                  >
                    {service.shortLabel}
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-primary" style={{ fontSize: '1.55rem', lineHeight: 1.22, marginBottom: '10px' }}>
                    {service.title}
                  </h3>
                  <p className="text-text-muted" style={{ fontSize: '0.96rem', lineHeight: 1.85 }}>
                    {service.desc}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 14px',
                    borderRadius: '18px',
                    background: 'var(--color-bg-light)',
                    border: '1px solid rgba(229,231,235,0.9)',
                    fontSize: '0.88rem',
                  }}
                >
                  <CheckCircle size={16} className="text-success shrink-0" />
                  <span className="text-text-muted">
                    <strong>Requirements:</strong> {service.requirements}
                  </span>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                  <a
                    href="https://wa.me/919998973263?text=Hi%2C%20I%20need%20guidance%20about%20Germany."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold"
                    style={{ justifyContent: 'center', width: '100%' }}
                  >
                    {service.cta} <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary grain-overlay relative overflow-hidden" style={{ padding: '88px 0 96px' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-[-5%] top-[-18%] h-56 w-56 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute right-[-5%] bottom-[-18%] h-56 w-56 rounded-full bg-white/8 blur-3xl" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            <div style={{ fontSize: '2rem', marginBottom: '16px' }}>🤝</div>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Free Consultancy
            </span>
            <h2 className="font-heading text-white" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)', marginBottom: '14px' }}>
              All consultancy is <span className="text-secondary">100% FREE</span> of charge
            </h2>
            <p className="text-white/70" style={{ fontSize: '1rem', lineHeight: 1.9, marginBottom: '28px' }}>
              We earn nothing from your visa - we just want you to succeed. If Germany is your goal, start with clarity, confidence, and the right guidance.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <a
                href="https://wa.me/919998973263?text=Hi%2C%20I%20want%20to%20book%20a%20free%20consultation%20call."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Book a Free Consultation Call
              </a>
              <a href="tel:+919998973263" className="btn-outline">
                <Phone size={18} /> +91 9998973263
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
