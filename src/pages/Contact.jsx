import { useEffect, useState } from 'react';
import {
  CheckCircle,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';

const contactCards = [
  {
    icon: MapPin,
    title: 'Visit Us',
    content: '103, The Grand Monarch, Near Seema Hall, 100 Feet Anandnagar Road, Satellite, Ahmedabad - 380015, Gujarat',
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
  {
    icon: Clock,
    title: 'Class Hours',
    content: 'Mon-Fri: 9:00 AM - 3:00 PM',
  },
];

const socialLinks = [
  {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://www.instagram.com/learn_german_with_dhara_shah/',
  },
  {
    icon: Facebook,
    label: 'Facebook',
    href: 'https://www.facebook.com/',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    href: 'https://wa.me/919998973263',
  },
];

function FieldLabel({ htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-text-dark" style={{ marginBottom: '8px' }}>
      {children}
    </label>
  );
}

function InputShell({ children }) {
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid rgba(229,231,235,0.9)',
        borderRadius: '18px',
        padding: '4px',
      }}
    >
      {children}
    </div>
  );
}

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact Dhara Shah | German Classes Satellite Ahmedabad';
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    level: 'Absolute Beginner',
    goal: 'Just Learning',
    batch: 'Morning 9-11am',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-bg-light min-h-screen">
      <section
        className="relative overflow-hidden bg-primary grain-overlay"
        style={{ marginTop: '-96px', padding: '148px 0 98px' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-secondary/12 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-8%] h-72 w-72 rounded-full bg-white/6 blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div
            className="contact-hero-grid"
            style={{
              maxWidth: '1160px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.05fr) minmax(320px, 0.95fr)',
              gap: '38px',
              alignItems: 'center',
            }}
          >
            <div>
              <div className="german-accent" style={{ fontSize: '0.82rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Kontakt
              </div>
              <h1 className="font-heading text-white" style={{ fontSize: 'clamp(3rem, 5.8vw, 5.1rem)', lineHeight: 1.03, marginBottom: '22px' }}>
                Let&apos;s Get
                <br />
                <span className="text-secondary">You Started</span>
              </h1>
              <p className="text-white/72" style={{ maxWidth: '700px', fontSize: '1.06rem', lineHeight: 1.9, marginBottom: '30px' }}>
                Have questions, want to enroll, or need guidance on the right German-learning path? Fill out the enquiry form or contact us directly in the way that feels easiest for you.
              </p>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '26px' }}>
                <a href="#contact-form" className="btn-gold">
                  Start Your Enquiry
                </a>
                <a href="https://wa.me/919998973263" target="_blank" rel="noopener noreferrer" className="btn-outline">
                  WhatsApp Instantly
                </a>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {[
                  'Fastest response on WhatsApp',
                  'Enquiry form for detailed questions',
                  'Visit, call, or message directly',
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
                Quick Contact Snapshot
              </div>
              <div style={{ display: 'grid', gap: '14px' }}>
                {contactCards.slice(0, 3).map((card) => (
                  <div
                    key={card.title}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '56px 1fr',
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
                      <card.icon size={24} />
                    </div>
                    <div>
                      <div className="text-white" style={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.2, marginBottom: '4px' }}>
                        {card.title}
                      </div>
                      <div className="text-white/60" style={{ fontSize: '0.84rem', lineHeight: 1.6 }}>
                        {card.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact-form" className="bg-white" style={{ padding: '88px 0 56px' }}>
        <div className="container-custom">
          <div
            className="contact-main-grid"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.05fr) minmax(300px, 0.95fr)',
              gap: '28px',
              alignItems: 'start',
            }}
          >
            <div>
              <div style={{ maxWidth: '720px', marginBottom: '28px' }}>
                <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  Enquiry Form
                </span>
                <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.3rem, 4vw, 3.7rem)', textAlign: 'left' }}>
                  Tell us where you are and where you want to go
                </h2>
                <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.85 }}>
                  Share your level, goal, and preferred batch so we can guide you toward the right next step quickly and clearly.
                </p>
              </div>

              <div
                style={{
                  background: '#fff',
                  border: '1px solid rgba(229,231,235,0.9)',
                  borderRadius: '32px',
                  padding: '30px',
                  boxShadow: '0 20px 60px rgba(10,25,49,0.06)',
                }}
              >
                {!submitted ? (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                        gap: '16px',
                      }}
                      className="contact-form-grid-two"
                    >
                      <div>
                        <FieldLabel htmlFor="contact-name">Full Name *</FieldLabel>
                        <InputShell>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className="w-full bg-transparent outline-none text-sm"
                            style={{ padding: '14px 16px', borderRadius: '14px' }}
                          />
                        </InputShell>
                      </div>

                      <div>
                        <FieldLabel htmlFor="contact-phone">
                          Phone Number * <span className="text-text-muted font-normal">(WhatsApp preferred)</span>
                        </FieldLabel>
                        <InputShell>
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 9876543210"
                            className="w-full bg-transparent outline-none text-sm"
                            style={{ padding: '14px 16px', borderRadius: '14px' }}
                          />
                        </InputShell>
                      </div>
                    </div>

                    <div>
                      <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                      <InputShell>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                          className="w-full bg-transparent outline-none text-sm"
                          style={{ padding: '14px 16px', borderRadius: '14px' }}
                        />
                      </InputShell>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                        gap: '16px',
                      }}
                      className="contact-form-grid-three"
                    >
                      <div>
                        <FieldLabel htmlFor="contact-level">Current Level</FieldLabel>
                        <InputShell>
                          <select
                            id="contact-level"
                            name="level"
                            value={formData.level}
                            onChange={handleChange}
                            className="w-full bg-transparent outline-none text-sm appearance-none"
                            style={{ padding: '14px 16px', borderRadius: '14px' }}
                          >
                            <option>Absolute Beginner</option>
                            <option>A1</option>
                            <option>A2</option>
                            <option>B1</option>
                            <option>B2</option>
                          </select>
                        </InputShell>
                      </div>

                      <div>
                        <FieldLabel htmlFor="contact-goal">Goal</FieldLabel>
                        <InputShell>
                          <select
                            id="contact-goal"
                            name="goal"
                            value={formData.goal}
                            onChange={handleChange}
                            className="w-full bg-transparent outline-none text-sm appearance-none"
                            style={{ padding: '14px 16px', borderRadius: '14px' }}
                          >
                            <option>Study in Germany</option>
                            <option>Ausbildung</option>
                            <option>Job</option>
                            <option>Spouse Visa</option>
                            <option>Opportunity Card</option>
                            <option>Just Learning</option>
                          </select>
                        </InputShell>
                      </div>

                      <div>
                        <FieldLabel htmlFor="contact-batch">Preferred Batch</FieldLabel>
                        <InputShell>
                          <select
                            id="contact-batch"
                            name="batch"
                            value={formData.batch}
                            onChange={handleChange}
                            className="w-full bg-transparent outline-none text-sm appearance-none"
                            style={{ padding: '14px 16px', borderRadius: '14px' }}
                          >
                            <option>Morning 9-11am</option>
                            <option>Afternoon 1-3pm</option>
                            <option>Custom</option>
                          </select>
                        </InputShell>
                      </div>
                    </div>

                    <div>
                      <FieldLabel htmlFor="contact-message">
                        Message <span className="text-text-muted font-normal">(optional)</span>
                      </FieldLabel>
                      <InputShell>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Any specific questions or requirements..."
                          className="w-full bg-transparent outline-none text-sm resize-none"
                          style={{ padding: '14px 16px', borderRadius: '14px' }}
                        />
                      </InputShell>
                    </div>

                    <button type="submit" className="btn-gold" style={{ width: 'fit-content' }}>
                      <Send size={18} /> Send Message
                    </button>
                  </form>
                ) : (
                  <div
                    style={{
                      textAlign: 'center',
                      padding: '26px 0',
                      maxWidth: '560px',
                      margin: '0 auto',
                    }}
                  >
                    <div
                      style={{
                        width: '72px',
                        height: '72px',
                        borderRadius: '999px',
                        background: 'rgba(16,185,129,0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 18px',
                      }}
                    >
                      <CheckCircle size={38} className="text-success" />
                    </div>
                    <h3 className="font-heading text-primary" style={{ fontSize: '2rem', marginBottom: '10px' }}>
                      Message Sent!
                    </h3>
                    <p className="text-text-muted" style={{ lineHeight: 1.85, marginBottom: '20px' }}>
                      Thank you, <strong>{formData.name}</strong>. We&apos;ll get back to you within 24 hours. If your enquiry is urgent, you can also continue the conversation directly on WhatsApp.
                    </p>
                    <a
                      href="https://wa.me/919998973263?text=Hi%20Dhara%20Ma'am%2C%20I%20just%20submitted%20a%20contact%20form%20on%20your%20website."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold"
                    >
                      <MessageCircle size={18} /> Or Chat on WhatsApp Now
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                position: 'sticky',
                top: '112px',
              }}
              className="contact-side-stack"
            >
              <div
                style={{
                  background: 'var(--color-primary)',
                  color: '#fff',
                  borderRadius: '30px',
                  padding: '28px',
                  boxShadow: '0 24px 60px rgba(10,25,49,0.14)',
                }}
              >
                <div className="german-accent" style={{ fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
                  Best Way To Reach Us
                </div>
                <h3 className="font-heading text-white" style={{ fontSize: '1.9rem', lineHeight: 1.12, marginBottom: '12px' }}>
                  Need a faster response?
                </h3>
                <p className="text-white/72" style={{ fontSize: '0.95rem', lineHeight: 1.85, marginBottom: '20px' }}>
                  For quick clarifications on batches, goals, or German levels, WhatsApp is often the fastest route.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '22px' }}>
                  {[
                    'Get direct answers on batches',
                    'Ask about Germany-related goals',
                    'Clarify next steps before enrolling',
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

                <a href="https://wa.me/919998973263" target="_blank" rel="noopener noreferrer" className="btn-gold w-full justify-center">
                  <MessageCircle size={18} /> Open WhatsApp Chat
                </a>
              </div>

              <div
                style={{
                  background: 'var(--color-bg-light)',
                  border: '1px solid rgba(229,231,235,0.9)',
                  borderRadius: '24px',
                  padding: '22px',
                }}
              >
                <div style={{ display: 'grid', gap: '12px' }}>
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-underline"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 14px',
                        borderRadius: '18px',
                        background: '#fff',
                        border: '1px solid rgba(229,231,235,0.9)',
                        color: 'var(--color-primary)',
                        fontWeight: 700,
                      }}
                    >
                      <span
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '999px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'var(--color-primary)',
                          color: '#fff',
                        }}
                      >
                        <social.icon size={18} />
                      </span>
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-light" style={{ padding: '32px 0 88px' }}>
        <div className="container-custom">
          <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
            <div style={{ maxWidth: '760px', marginBottom: '28px' }}>
              <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Contact & Location
              </span>
              <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)', textAlign: 'left' }}>
                Visit us, call us, or plan your next conversation
              </h2>
              <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.85 }}>
                Every contact option is available here - so whether you want to visit the institute, call directly, or locate us on the map, everything is easy to scan and act on.
              </p>
            </div>

            <div
              className="contact-support-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '28px',
                alignItems: 'stretch',
              }}
            >
              <div
                className="contact-card-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '18px',
                }}
              >
                {contactCards.map((card) => (
                  <div
                    key={card.title}
                    style={{
                      background: '#fff',
                      border: '1px solid rgba(229,231,235,0.9)',
                      borderRadius: '24px',
                      padding: '24px',
                      boxShadow: '0 14px 40px rgba(10,25,49,0.05)',
                    }}
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(212,175,55,0.14)',
                        marginBottom: '14px',
                      }}
                    >
                      <card.icon size={20} className="text-secondary" />
                    </div>
                    <h3 className="text-primary" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px' }}>
                      {card.title}
                    </h3>
                    {card.href ? (
                      <a href={card.href} className="text-text-muted no-underline hover:text-secondary" style={{ fontSize: '0.92rem', lineHeight: 1.8 }}>
                        {card.content}
                      </a>
                    ) : (
                      <p className="text-text-muted" style={{ fontSize: '0.92rem', lineHeight: 1.8 }}>
                        {card.content}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: '#fff',
                  border: '1px solid rgba(229,231,235,0.9)',
                  borderRadius: '30px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 60px rgba(10,25,49,0.06)',
                  minHeight: '100%',
                }}
              >
                <div style={{ padding: '24px 24px 18px' }}>
                  <div className="german-accent" style={{ fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>
                    Find The Institute
                  </div>
                  <h3 className="font-heading text-primary" style={{ fontSize: '1.7rem', lineHeight: 1.15, marginBottom: '8px' }}>
                    Reach us with confidence
                  </h3>
                  <p className="text-text-muted" style={{ fontSize: '0.94rem', lineHeight: 1.8 }}>
                    Use the map to locate the institute and plan your visit to our Satellite, Ahmedabad location.
                  </p>
                </div>

                <div style={{ height: '360px' }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.1!2d72.5!3d23.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s=ChIJEwH8WQCFXjkRQ_7XP_PrZug!2sThe%20Grand%20Monarch!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Learn German With Dhara Shah Location"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
