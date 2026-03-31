import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Wrench, GraduationCap, Sparkles, Heart, ArrowRight, Phone, CheckCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const services = [
  {
    icon: Wrench,
    emoji: '🔧',
    title: 'Ausbildung (Vocational Training)',
    desc: "Germany's Ausbildung is a paid apprenticeship program where you earn a salary while learning a skilled trade. Dhara Ma'am provides FREE guidance on eligibility, application, German language requirements, and preparation.",
    requirements: 'Min. B2 German | Relevant field interest',
    cta: 'Get Free Ausbildung Guidance',
    color: 'bg-blue-500',
  },
  {
    icon: GraduationCap,
    emoji: '🎓',
    title: 'Student Visa (University Admission)',
    desc: 'Study at world-class German public universities — many offer zero tuition fees. Get guidance on language requirements, blocked account, APS certificate, and visa documentation.',
    requirements: 'B1/B2 German | Motivation letter',
    cta: 'Get Free Student Visa Guidance',
    color: 'bg-purple-500',
  },
  {
    icon: Sparkles,
    emoji: '🌟',
    title: 'Opportunity Card (Chancenkarte)',
    desc: "Germany's new points-based immigration card allows skilled professionals to move to Germany and find employment on arrival — even without a job offer in hand.",
    requirements: 'B1 German | Qualification check',
    cta: 'Check Your Eligibility',
    color: 'bg-amber-500',
  },
  {
    icon: Heart,
    emoji: '💑',
    title: 'Spouse Visa',
    desc: "Reunite with your partner in Germany. Spouse visa for Germany requires A1 German proficiency (rising to A2). Dhara Ma'am helps you prepare efficiently and with confidence.",
    requirements: 'A1 German minimum',
    cta: 'Start Spouse Visa Prep',
    color: 'bg-rose-500',
  },
];

export default function GermanyDream() {
  useEffect(() => {
    document.title = 'Germany Visa & Ausbildung Consultancy Ahmedabad | Free Guidance';
  }, []);

  const heroRef = useScrollReveal();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/germany-dream.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div ref={heroRef} className="reveal container-custom section-padding !py-28 relative z-10 text-center">
          <span className="german-accent text-sm tracking-widest uppercase text-secondary">Ihr Deutschland-Traum</span>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            Your Dream of Germany —<br />We'll Help You Get There
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Free consultancy for every Germany-bound student.<br />
            Ausbildung. Student Visa. Opportunity Card. Spouse Visa.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => {
              const ref = useScrollReveal();
              return (
                <div key={service.title} ref={ref} className="reveal card group hover:border-secondary/30">
                  <div className="text-4xl mb-4">{service.emoji}</div>
                  <h3 className="font-heading text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed mb-4">{service.desc}</p>
                  <div className="flex items-center gap-2 text-xs text-text-muted bg-bg-light rounded-lg px-3 py-2 mb-5">
                    <CheckCircle size={14} className="text-success" />
                    <span><strong>Requirements:</strong> {service.requirements}</span>
                  </div>
                  <a
                    href="https://wa.me/919998973263?text=Hi%2C%20I%20need%20guidance%20about%20Germany."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-secondary font-semibold text-sm hover:gap-3 transition-all no-underline"
                  >
                    {service.cta} <ArrowRight size={16} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Free CTA Banner */}
      <section className="bg-primary grain-overlay relative overflow-hidden">
        <div className="container-custom section-padding !py-16 relative z-10 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="text-3xl mb-4">🤝</div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
              All consultancy is <span className="text-secondary">100% FREE</span> of charge.
            </h2>
            <p className="text-white/60 mb-8">
              We earn nothing from your visa — we just want you to succeed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
    </>
  );
}
