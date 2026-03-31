import { useEffect } from 'react';
import { Sun, Sunrise, MapPin, Phone, Mail, MessageCircle, Clock, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

export default function Batches({ onOpenDemo }) {
  useEffect(() => {
    document.title = 'Batch Timings | German Classes Ahmedabad | Dhara Shah';
  }, []);

  const heroRef = useScrollReveal();
  const batchRef = useScrollReveal();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary grain-overlay overflow-hidden">
        <div ref={heroRef} className="reveal container-custom section-padding !py-24 relative z-10 text-center">
          <span className="german-accent text-sm tracking-widest uppercase text-secondary">Kurszeiten</span>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            Join a Batch That Fits Your Schedule
          </h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Small batches, flexible timings. Morning or afternoon — choose what works for you.
          </p>
        </div>
      </section>

      {/* Batch Cards */}
      <section className="section-padding bg-bg-light">
        <div ref={batchRef} className="reveal container-custom">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Morning */}
            <div className="card !p-0 overflow-hidden group hover:border-secondary/30">
              <div className="bg-gradient-to-r from-amber-400 to-orange-400 p-6 text-white text-center">
                <Sunrise size={40} className="mx-auto mb-2" />
                <h2 className="font-heading text-2xl font-bold">Morning Batch</h2>
              </div>
              <div className="p-8">
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-text-muted text-sm">Days</span>
                    <span className="font-semibold text-primary">Monday to Friday</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-text-muted text-sm">Time</span>
                    <span className="font-semibold text-primary">9:00 AM – 11:00 AM</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-text-muted text-sm">Levels</span>
                    <span className="font-semibold text-primary">A1, A2, B1, B2</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-text-muted text-sm">Mode</span>
                    <span className="font-semibold text-primary">Offline + Online</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-text-muted text-sm">Seats</span>
                    <span className="font-semibold text-accent">Limited</span>
                  </div>
                </div>
                <button onClick={onOpenDemo} className="btn-gold w-full justify-center">
                  Reserve My Seat — Morning
                </button>
              </div>
            </div>

            {/* Afternoon */}
            <div className="card !p-0 overflow-hidden group hover:border-secondary/30">
              <div className="bg-gradient-to-r from-sky-400 to-blue-500 p-6 text-white text-center">
                <Sun size={40} className="mx-auto mb-2" />
                <h2 className="font-heading text-2xl font-bold">Afternoon Batch</h2>
              </div>
              <div className="p-8">
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-text-muted text-sm">Days</span>
                    <span className="font-semibold text-primary">Monday to Friday</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-text-muted text-sm">Time</span>
                    <span className="font-semibold text-primary">1:00 PM – 3:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-text-muted text-sm">Levels</span>
                    <span className="font-semibold text-primary">A1, A2, B1, B2</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-text-muted text-sm">Mode</span>
                    <span className="font-semibold text-primary">Offline + Online</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-text-muted text-sm">Seats</span>
                    <span className="font-semibold text-accent">Limited</span>
                  </div>
                </div>
                <button onClick={onOpenDemo} className="btn-gold w-full justify-center">
                  Reserve My Seat — Afternoon
                </button>
              </div>
            </div>
          </div>

          {/* Info Boxes */}
          <div className="max-w-4xl mx-auto mt-12 grid sm:grid-cols-3 gap-6">
            <div className="card text-center">
              <MapPin className="mx-auto mb-3 text-secondary" size={24} />
              <h3 className="font-semibold text-primary text-sm mb-1">Location</h3>
              <p className="text-text-muted text-xs leading-relaxed">
                103, The Grand Monarch, Near Seema Hall, 100 Feet Anandnagar Road, Satellite, Ahmedabad – 380015
              </p>
            </div>
            <div className="card text-center">
              <Phone className="mx-auto mb-3 text-secondary" size={24} />
              <h3 className="font-semibold text-primary text-sm mb-1">Call / WhatsApp</h3>
              <a href="tel:+919998973263" className="text-text-muted text-sm no-underline hover:text-secondary">
                +91 9998973263
              </a>
            </div>
            <div className="card text-center">
              <Mail className="mx-auto mb-3 text-secondary" size={24} />
              <h3 className="font-semibold text-primary text-sm mb-1">Email</h3>
              <a href="mailto:dharah2002@gmail.com" className="text-text-muted text-sm no-underline hover:text-secondary">
                dharah2002@gmail.com
              </a>
            </div>
          </div>

          {/* Custom Timing */}
          <div className="max-w-2xl mx-auto mt-12 card text-center !bg-primary text-white">
            <p className="text-white/70 mb-4">
              Can't find a suitable time? Contact us — we may be able to arrange a custom slot.
            </p>
            <a
              href="https://wa.me/919998973263?text=Hi%2C%20I%20need%20a%20custom%20batch%20timing."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex"
            >
              <MessageCircle size={18} /> Contact for Custom Timing
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
