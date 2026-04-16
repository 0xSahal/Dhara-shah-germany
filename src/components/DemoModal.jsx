import { useState } from 'react';
import { X, CheckCircle, MessageCircle, Clock3, GraduationCap, Sparkles } from 'lucide-react';

function DetailPill({ icon: Icon, label }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 14px',
        borderRadius: '999px',
        background: 'rgba(255,255,255,0.08)',
        color: 'rgba(255,255,255,0.88)',
        fontSize: '0.84rem',
      }}
    >
      <Icon size={14} className="text-secondary" />
      {label}
    </div>
  );
}

export default function DemoModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    level: 'Beginner',
    time: 'Morning',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({ name: '', whatsapp: '', level: 'Beginner', time: 'Morning' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-6" onClick={handleClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <div
        className="demo-modal-shell relative w-full overflow-hidden bg-white shadow-2xl animate-scale-in"
        style={{ borderRadius: '34px', maxWidth: '980px', maxHeight: '88vh', width: 'min(980px, 92vw)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/92 text-text-muted shadow-sm transition-colors hover:text-text-dark"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div
            className="demo-modal-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.08fr) minmax(360px, 0.92fr)',
              maxHeight: '88vh',
            }}
          >
            <div
              className="demo-modal-panel demo-modal-panel-primary relative overflow-hidden bg-primary grain-overlay text-white"
              style={{ padding: '40px 40px 36px', overflowY: 'auto' }}
            >
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -right-20 top-6 h-48 w-48 rounded-full bg-secondary/14 blur-3xl" />
                <div className="absolute left-[-8%] bottom-[-10%] h-44 w-44 rounded-full bg-white/8 blur-3xl" />
              </div>

              <div className="relative z-10">
                <div style={{ fontSize: '2.4rem', marginBottom: '18px' }}>🇩🇪</div>
                <div className="german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '14px' }}>
                  Free Demo Class
                </div>
                <h2
                  className="font-heading"
                  style={{
                    fontSize: 'clamp(2.4rem, 4vw, 3.8rem)',
                    lineHeight: 1.04,
                    marginBottom: '18px',
                    maxWidth: '520px',
                  }}
                >
                  Book Your
                  <br />
                  <span className="text-secondary">FREE Demo Class</span>
                </h2>
                <p className="text-white/72" style={{ maxWidth: '560px', fontSize: '1rem', lineHeight: 1.9, marginBottom: '26px' }}>
                  Experience Dhara Ma&apos;am&apos;s teaching the same way our students do: a practical session, clear guidance, and zero pressure before you decide.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '28px' }}>
                  <DetailPill icon={GraduationCap} label="Level-based guidance" />
                  <DetailPill icon={Clock3} label="Flexible timing preference" />
                  <DetailPill icon={Sparkles} label="No commitment required" />
                </div>

                <div
                  className="demo-modal-benefits"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '14px',
                  }}
                >
                  {[
                    {
                      icon: GraduationCap,
                      title: 'Right Starting Point',
                      label: 'Tell us your current level and we will guide you toward the right class experience.',
                    },
                    {
                      icon: Clock3,
                      title: 'Schedule Fit',
                      label: 'Choose the timing that works best so the demo already feels relevant to your routine.',
                    },
                    {
                      icon: Sparkles,
                      title: 'Confident First Step',
                      label: 'Explore the class vibe, ask questions, and understand what comes next before enrolling.',
                    },
                  ].map(({ icon: Icon, title, label }) => (
                    <div
                      key={label}
                      style={{
                        padding: '18px',
                        borderRadius: '24px',
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <div
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'rgba(255,255,255,0.10)',
                          color: 'var(--color-secondary)',
                          marginBottom: '14px',
                        }}
                      >
                        <Icon size={18} />
                      </div>
                      <div className="text-white" style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: '8px', lineHeight: 1.3 }}>
                        {title}
                      </div>
                      <div className="text-white/72" style={{ fontSize: '0.86rem', lineHeight: 1.75 }}>
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="demo-modal-panel demo-modal-panel-form" style={{ padding: '34px 32px 32px', overflowY: 'auto' }}>
              <div style={{ marginBottom: '24px' }}>
                <div className="german-accent" style={{ fontSize: '0.76rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>
                  Demo Request
                </div>
                <h3 className="font-heading text-primary" style={{ fontSize: '2rem', lineHeight: 1.1, marginBottom: '8px' }}>
                  Tell us a little about you
                </h3>
                <p className="text-text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.8 }}>
                  Fill this in and we&apos;ll help schedule the right demo class for you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="demo-name" className="mb-1.5 block text-sm font-medium text-text-dark">
                    Your Name *
                  </label>
                  <input
                    id="demo-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-2xl border border-border bg-bg-light px-4 py-3.5 text-sm outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                  />
                </div>

                <div>
                  <label htmlFor="demo-whatsapp" className="mb-1.5 block text-sm font-medium text-text-dark">
                    WhatsApp Number *
                  </label>
                  <input
                    id="demo-whatsapp"
                    name="whatsapp"
                    type="tel"
                    required
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    className="w-full rounded-2xl border border-border bg-bg-light px-4 py-3.5 text-sm outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-level" className="mb-1.5 block text-sm font-medium text-text-dark">
                      Current Level
                    </label>
                    <select
                      id="demo-level"
                      name="level"
                      value={formData.level}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-2xl border border-border bg-bg-light px-4 py-3.5 text-sm outline-none transition-all focus:border-secondary"
                    >
                      <option>Beginner</option>
                      <option>A1</option>
                      <option>A2</option>
                      <option>B1+</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="demo-time" className="mb-1.5 block text-sm font-medium text-text-dark">
                      Preferred Time
                    </label>
                    <select
                      id="demo-time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-2xl border border-border bg-bg-light px-4 py-3.5 text-sm outline-none transition-all focus:border-secondary"
                    >
                      <option>Morning</option>
                      <option>Afternoon</option>
                    </select>
                  </div>
                </div>

                <div
                  style={{
                    padding: '16px',
                    borderRadius: '22px',
                    background: 'var(--color-bg-light)',
                    border: '1px solid rgba(229,231,235,0.9)',
                  }}
                >
                  <div className="text-primary" style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '4px' }}>
                    What happens next?
                  </div>
                  <div className="text-text-muted" style={{ fontSize: '0.84rem', lineHeight: 1.7 }}>
                    We&apos;ll review your level and timing, then reach out on WhatsApp to confirm the free demo slot.
                  </div>
                </div>

                <button type="submit" className="btn-gold mt-1 w-full justify-center text-base">
                  Confirm My Free Demo
                </button>

                <p className="text-center text-xs text-text-muted">
                  No credit card. No commitment. Just German.
                </p>
              </form>
            </div>
          </div>
        ) : (
          <div
            className="demo-modal-success relative overflow-hidden bg-white"
            style={{ padding: '42px 30px 38px', maxHeight: '88vh', overflowY: 'auto' }}
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute right-[-4%] top-[-6%] h-40 w-40 rounded-full bg-secondary/10 blur-3xl" />
            </div>
            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <div className="mx-auto mb-5 flex items-center justify-center rounded-full bg-success/10" style={{ width: '72px', height: '72px' }}>
                <CheckCircle size={38} className="text-success" />
              </div>
              <div className="german-accent mb-3 text-xs uppercase tracking-[0.18em] text-secondary">
                Demo Request Received
              </div>
              <h3 className="font-heading mb-3 text-4xl font-bold text-primary" style={{ lineHeight: 1.05 }}>
                Vielen Dank!
              </h3>
              <p className="mx-auto mb-6 max-w-lg text-text-muted" style={{ lineHeight: 1.85 }}>
                Thank you, <strong>{formData.name}</strong>. We&apos;ll contact you on WhatsApp shortly to confirm your free demo class and preferred timing.
              </p>

              <div
                className="demo-modal-success-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '14px',
                  marginBottom: '26px',
                }}
              >
                <div>
                  <div style={{ padding: '18px', borderRadius: '22px', border: '1px solid rgba(229,231,235,0.9)', background: 'var(--color-bg-light)', textAlign: 'left' }}>
                    <div className="mb-1 text-xs uppercase tracking-[0.12em] text-text-muted">Level</div>
                    <div className="font-semibold text-primary">{formData.level}</div>
                  </div>
                </div>
                <div>
                  <div style={{ padding: '18px', borderRadius: '22px', border: '1px solid rgba(229,231,235,0.9)', background: 'var(--color-bg-light)', textAlign: 'left' }}>
                    <div className="mb-1 text-xs uppercase tracking-[0.12em] text-text-muted">Preferred Time</div>
                    <div className="font-semibold text-primary">{formData.time}</div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/919998973263?text=Hi%20Dhara%20Ma'am%2C%20I%20am%20${encodeURIComponent(formData.name)}%20and%20I'd%20like%20to%20book%20a%20free%20demo%20class.%20My%20level%3A%20${formData.level}%2C%20Preferred%20time%3A%20${formData.time}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-semibold text-white no-underline transition-colors hover:bg-whatsapp/90"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp Now
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="mt-4 inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-bg-light"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
