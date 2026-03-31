import { useEffect } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  useEffect(() => {
    document.title = '100+ Student Reviews | Learn German With Dhara Shah | 5-Star Rated';
  }, []);

  const heroRef = useScrollReveal();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary grain-overlay overflow-hidden">
        <div ref={heroRef} className="reveal container-custom section-padding !py-24 relative z-10 text-center">
          <span className="german-accent text-sm tracking-widest uppercase text-secondary">Bewertungen</span>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            100+ Students. 5 Stars. Zero Complaints.
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Don't take our word for it — read what Ahmedabad's German learners say about Dhara Ma'am.
          </p>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="bg-white py-10 border-b border-border">
        <div className="container-custom flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-3 bg-amber-50 px-6 py-4 rounded-2xl">
            <div className="text-center">
              <div className="font-heading text-3xl font-bold text-primary">4.9</div>
              <div className="stars text-sm">★★★★★</div>
            </div>
            <div className="text-left">
              <div className="font-semibold text-primary text-sm">JustDial</div>
              <div className="text-text-muted text-xs">61 ratings</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-blue-50 px-6 py-4 rounded-2xl">
            <div className="text-center">
              <div className="font-heading text-3xl font-bold text-primary">5.0</div>
              <div className="stars text-sm">★★★★★</div>
            </div>
            <div className="text-left">
              <div className="font-semibold text-primary text-sm">Google</div>
              <div className="text-text-muted text-xs">48 reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {testimonials.map((t) => {
              const ref = useScrollReveal();
              return (
                <div key={t.id} ref={ref} className="reveal card">
                  <div className="stars text-lg mb-3">{'★'.repeat(t.rating)}</div>
                  <p className="text-text-dark text-sm leading-relaxed mb-5 italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-heading font-bold text-sm">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-primary text-sm">{t.name}</div>
                        <div className="text-text-muted text-xs">{t.level} Student</div>
                      </div>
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

          {/* External Links */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-14">
            <a
              href="https://www.google.com/search?q=Learn+German+With+Dhara+Shah+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors no-underline"
            >
              Read All Reviews on Google <ExternalLink size={16} />
            </a>
            <span className="text-text-muted hidden sm:inline">|</span>
            <a
              href="https://www.justdial.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors no-underline"
            >
              Read All Reviews on JustDial <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
