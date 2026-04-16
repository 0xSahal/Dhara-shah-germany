import { Link } from 'react-router-dom';
import { ArrowRight, Star, GraduationCap, Briefcase, Globe, Phone, MessageCircle, Calendar, Award, Users, Clock } from 'lucide-react';
import { useScrollReveal, useCountUp } from '../hooks/useAnimations';
import { courses } from '../data/courses';
import { testimonials } from '../data/testimonials';

function HeroBadges() {
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-4 mr-8">
      {['A1', 'A2', 'B1', 'B2'].map((level, i) => (
        <div
          key={level}
          className={`level-badge ${level.toLowerCase()} animate-float`}
          style={{
            animationDelay: `${i * 0.4}s`,
            transform: `translateX(${i % 2 === 0 ? '0' : '20'}px)`,
          }}
        >
          {level}
        </div>
      ))}
    </div>
  );
}

function StatsSection() {
  const stats = [
    { end: 61, suffix: '+', label: 'Satisfied Students', icon: Users },
    { end: 5.0, suffix: ' ⭐', label: 'Google Rating', isDecimal: true, icon: Star },
    { end: 15, suffix: '+', label: 'Years of Experience', icon: Award },
    { end: 4, suffix: '', label: 'Course Levels', icon: GraduationCap },
  ];

  return (
    <section className="bg-bg-light section-padding !py-20">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ end, suffix, label, isDecimal, icon: Icon }) {
  const { count, ref } = useCountUp(isDecimal ? end * 10 : end, 2000);
  const display = isDecimal ? (count / 10).toFixed(1) : count;

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <Icon className="text-secondary mb-4" size={30} />
      <div className="font-heading text-4xl md:text-5xl font-bold text-secondary">
        {display}{suffix}
      </div>
      <div className="text-text-muted text-sm mt-3 font-medium">{label}</div>
    </div>
  );
}

function WhyGermanSection() {
  const ref = useScrollReveal();
  const cards = [
    {
      icon: GraduationCap,
      title: 'Study in Germany',
      desc: 'Access world-class German public universities, many tuition-free. Engineering, Management, Sciences — your options are endless.',
    },
    {
      icon: Briefcase,
      title: 'Ausbildung & Work',
      desc: "Germany's vocational training (Ausbildung) is a golden pathway. Get paid while you learn a skilled trade in Germany.",
    },
    {
      icon: Globe,
      title: 'Opportunity Card',
      desc: "Germany's new points-based immigration card lets skilled professionals move to Germany and find work on arrival.",
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div ref={ref} className="reveal text-center mb-16">
          <span className="german-accent text-sm tracking-widest uppercase">Warum Deutsch?</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3">
            Why German is the Smartest Language to Learn
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-10 stagger-children">
          {cards.map((card, i) => {
            const cardRef = useScrollReveal();
            return (
              <div key={i} ref={cardRef} className="reveal card text-center group">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors" style={{ margin: '0 auto 24px auto' }}>
                  <card.icon size={28} className="text-secondary" />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary mb-4">{card.title}</h3>
                <p className="text-text-muted text-[15px] leading-[1.85]">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AboutTeaser() {
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal();

  return (
    <section className="section-padding bg-bg-light">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div ref={leftRef} className="reveal-left reveal-left-mobile-top relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/dhara-shah.png"
                alt="Dhara Shah — German Language Trainer"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 bg-primary/90 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm font-medium">
                <Award size={14} className="inline mr-1.5 text-secondary" />
                Ex Goethe-Zentrum Faculty
              </div>
            </div>
          </div>

          <div ref={rightRef} className="reveal-right reveal-right-mobile-bottom">
            <span className="german-accent text-sm tracking-widest uppercase">Ihre Deutschlehrerin</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2 mb-6">
              15 Years. One Passion. <span className="text-secondary">German.</span>
            </h2>
            <div className="space-y-5 text-text-muted text-[15px] leading-[1.9]">
              <p>
                Dhara Shah spent over 15 years teaching German at <strong className="text-text-dark">Goethe-Zentrum Ahmedabad</strong> — 
                the official German cultural institute — before starting her own classes in 2023.
              </p>
              <p>
                Her approach is simple: small batches, personal attention, and lessons that 
                actually make sense in your daily life. From absolute beginners to 
                B2-level exam aspirants, Dhara Ma'am has guided hundreds of students 
                toward fluency, visas, and new lives in Germany.
              </p>
              <p>
                With a <strong className="text-text-dark">5-star rating across 100+ reviews</strong>, her students don't just pass 
                exams — they move to Germany.
              </p>
            </div>
            <Link to="/about" className="btn-gold inline-flex" style={{ marginTop: '40px' }}>
              Know More About Dhara Ma'am <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function CoursesOverview() {
  const headRef = useScrollReveal();

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div ref={headRef} className="reveal text-center mb-16">
          <span className="german-accent text-sm tracking-widest uppercase">Unsere Kurse</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3">
            Structured German Learning from A1 to B2
          </h2>
          <p className="text-text-muted mt-4 max-w-2xl mx-auto text-[15px] leading-relaxed">
            Every level is designed to build on the last — speak, read, write, and ace your Goethe exam.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 stagger-children">
          {courses.map((course) => {
            const cardRef = useScrollReveal();
            return (
              <div key={course.id} ref={cardRef} className="reveal card group">
                <div className="flex items-start gap-5">
                  <div className={`level-badge ${course.badgeClass} flex-shrink-0`}>
                    {course.level}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-lg font-bold text-primary group-hover:text-secondary transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-text-muted text-sm mt-3 leading-relaxed">{course.shortDesc}</p>
                    <div className="flex items-center gap-5 mt-4 text-xs text-text-muted">
                      <span className="flex items-center gap-1.5"><Clock size={14} /> {course.duration}</span>
                      <span className="flex items-center gap-1.5"><Calendar size={14} /> {course.schedule}</span>
                    </div>
                    <Link
                      to={`/courses/${course.id}`}
                      className="inline-flex items-center gap-1.5 text-secondary font-semibold text-sm mt-5 hover:gap-3 transition-all no-underline"
                    >
                      Enroll Now <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center" style={{ marginTop: '56px' }}>
          <Link to="/courses" className="btn-outline !text-primary !border-primary hover:!bg-primary hover:!text-white inline-flex">
            View All Courses <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function BatchTimingsMini({ onOpenDemo }) {
  const ref = useScrollReveal();

  return (
    <section className="section-padding bg-bg-light !py-16">
      <div className="container-custom">
        <div className="card max-w-2xl text-center !p-10 shadow-xl border-t-4 border-t-secondary" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
          <div className="text-3xl mb-3">📅</div>
          <h2 className="font-heading text-2xl font-bold text-primary mb-6">New Batches Starting Soon</h2>
          <div className="grid sm:grid-cols-2" style={{ gap: '24px', margin: '32px 0' }}>
            <div className="bg-primary text-white rounded-2xl shadow-md hover:-translate-y-1 transition-transform" style={{ padding: '36px 24px' }}>
              <div className="font-semibold text-secondary text-xl">🌅 Morning Batch</div>
              <div className="text-white/80 text-[15px] font-medium" style={{ marginTop: '12px' }}>Mon–Fri | 9:00 AM – 11:00 AM</div>
            </div>
            <div className="bg-primary text-white rounded-2xl shadow-md hover:-translate-y-1 transition-transform" style={{ padding: '36px 24px' }}>
              <div className="font-semibold text-secondary text-xl">☀️ Afternoon Batch</div>
              <div className="text-white/80 text-[15px] font-medium" style={{ marginTop: '12px' }}>Mon–Fri | 1:00 PM – 3:00 PM</div>
            </div>
          </div>
          <p className="text-accent font-medium text-sm mb-6">⚠️ Limited Seats Per Batch</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="tel:+919998973263" className="btn-gold">
              <Phone size={18} /> Call to Reserve Your Seat
            </a>
            <a
              href="https://wa.me/919998973263?text=Hi%2C%20I%20want%20to%20know%20about%20batch%20timings."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !text-primary !border-primary hover:!bg-primary hover:!text-white"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const headRef = useScrollReveal();
  const displayTestimonials = testimonials.slice(0, 3);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div ref={headRef} className="reveal text-center mb-16">
          <span className="german-accent text-sm tracking-widest uppercase">Bewertungen</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3">
            What Our Students Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 stagger-children">
          {displayTestimonials.map((t) => {
            const cardRef = useScrollReveal();
            return (
              <div key={t.id} ref={cardRef} className="reveal card">
                <div className="stars text-lg mb-4">{'★'.repeat(t.rating)}</div>
                <p className="text-text-dark text-sm leading-[1.85] mb-6 italic">"{t.text}"</p>
                <div className="flex items-center justify-between pt-5 border-t border-border">
                  <div>
                    <div className="font-semibold text-primary text-sm">{t.name}</div>
                    <div className="text-text-muted text-xs">{t.level} Student</div>
                  </div>
                  <span className={`text-xs font-mono px-2.5 py-1 rounded-full ${
                    t.platform === 'Google'
                      ? 'bg-blue-50 text-blue-600'
                      : 'bg-amber-50 text-amber-600'
                  }`}>
                    {t.platform}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link to="/testimonials" className="inline-flex items-center gap-1.5 text-secondary font-semibold hover:gap-3 transition-all no-underline">
            Read All 100+ Reviews <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function GermanyDreamBanner() {
  const ref = useScrollReveal();

  return (
    <section className="relative bg-primary grain-overlay overflow-hidden">
      <div ref={ref} className="reveal container-custom section-padding !py-16 relative z-10 text-center">
        <div className="text-3xl mb-3">📋</div>
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
          Need Help with Germany Visa, Ausbildung, or Opportunity Card?
        </h2>
        <p className="text-white/70 max-w-xl text-[15px] leading-relaxed" style={{ margin: '0 auto 40px auto', textAlign: 'center' }}>
          Dhara Ma'am provides <span className="text-secondary font-semibold">FREE consultancy</span> for Germany-bound students.
        </p>
        <Link to="/germany-dream" className="btn-gold">
          Get Free Guidance <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

function FreeDemoCTA({ onOpenDemo }) {
  const ref = useScrollReveal();

  return (
    <section className="section-padding bg-bg-light">
      <div className="container-custom">
        <div className="text-center max-w-2xl" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
          <span className="german-accent text-sm tracking-widest uppercase">Kostenlos testen</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">
            Start Learning German — Zero Risk
          </h2>
          <p className="text-text-muted mb-10 text-[15px] leading-relaxed">
            Book a FREE demo class and experience Dhara Ma'am's teaching 
            before committing to any course.
          </p>
          <button onClick={onOpenDemo} className="btn-gold text-lg !px-10 !py-4">
            Book My Free Demo Class
          </button>
          <p className="text-text-muted text-xs mt-4">
            No credit card. No commitment. Just German.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home({ onOpenDemo }) {
  return (
    <>
      {/* Hero */}
      <section
        className="relative bg-primary grain-overlay overflow-hidden min-h-[90vh] flex items-start"
        style={{ paddingTop: '100px', paddingBottom: '80px' }}
      >
        {/* Brandenburg Gate watermark */}
        <div className="absolute inset-0 opacity-[0.03] bg-no-repeat bg-center bg-contain pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160' fill='white'%3E%3Crect x='20' y='120' width='160' height='40'/%3E%3Crect x='30' y='40' width='12' height='80'/%3E%3Crect x='60' y='40' width='12' height='80'/%3E%3Crect x='90' y='40' width='12' height='80'/%3E%3Crect x='128' y='40' width='12' height='80'/%3E%3Crect x='158' y='40' width='12' height='80'/%3E%3Crect x='20' y='30' width='160' height='14' rx='2'/%3E%3Crect x='75' y='8' width='50' height='26' rx='3'/%3E%3C/svg%3E")`,
          }}
        />

        <HeroBadges />

        <div className="container-custom relative z-10 pb-20">
          <div className="max-w-2xl">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              <span className="hero-word">Speak</span>{' '}
              <span className="hero-word text-secondary">German.</span>
              <br />
              <span className="hero-word">Open</span>{' '}
              <span className="hero-word">Doors</span>
              <br />
              <span className="hero-word">to</span>{' '}
              <span className="hero-word text-secondary">Germany.</span>
            </h1>

            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-8 max-w-xl animate-fade-in" style={{ animationDelay: '0.9s' }}>
              Expert-led German classes from A1 to B2 by Dhara Shah — 
              former Goethe-Zentrum trainer with 15+ years of experience.
              <br className="hidden sm:block" />
              Small batches. Personalised learning. Results that speak.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 animate-fade-in" style={{ animationDelay: '1.1s', marginBottom: '56px' }}>
              <button onClick={onOpenDemo} className="btn-gold text-lg">
                Book Free Demo Class
              </button>
              <Link to="/courses" className="btn-outline text-lg">
                Explore Courses <ArrowRight size={20} />
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap animate-fade-in" style={{ animationDelay: '1.3s', gap: '8px' }}>
              {[
                { icon: '⭐', text: '4.9 / 5 — JustDial' },
                { icon: '⭐', text: '5.0 / 5 — Google' },
                { icon: '🎓', text: '15+ Years Experience' },
                { icon: '🏛️', text: 'Ex-Goethe-Zentrum' },
              ].map((badge, i) => (
                <span
                  key={i}
                  className="inline-flex items-center bg-white/10 backdrop-blur-sm text-white/90 font-medium rounded-full border border-white/10"
                  style={{ padding: '6px 12px', fontSize: '12px', gap: '4px' }}
                >
                  {badge.icon} {badge.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StatsSection />
      <WhyGermanSection />
      <AboutTeaser />
      <CoursesOverview />
      <BatchTimingsMini onOpenDemo={onOpenDemo} />
      <TestimonialsSection />
      <GermanyDreamBanner />
      <FreeDemoCTA onOpenDemo={onOpenDemo} />
    </>
  );
}
