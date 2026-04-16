import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Mail, Clock } from 'lucide-react';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Dhara Shah' },
  { to: '/batches', label: 'Batch Timings' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact Us' },
];

const courseLinks = [
  { to: '/courses/a1', label: 'A1 — Beginners' },
  { to: '/courses/a2', label: 'A2 — Elementary' },
  { to: '/courses/b1', label: 'B1 — Intermediate' },
  { to: '/courses/b2', label: 'B2 — Upper Intermediate' },
  { to: '/germany-dream', label: 'Germany Dream' },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-custom" style={{ paddingTop: '60px', paddingBottom: '32px' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2 no-underline text-white mb-4">
              <span className="text-3xl">🇩🇪</span>
              <div>
                <span className="font-heading text-xl font-bold">Dhara Shah</span>
                <span className="block text-xs text-secondary font-mono -mt-1">Learn German</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-[1.9] mb-8">
              Expert-led German classes from A1 to B2. 15+ years of experience. 
              Ex Goethe-Zentrum trainer. Small batches, personalised learning.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/learn_german_with_dhara_shah/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://wa.me/919998973263?text=Hi%20Dhara%20Ma'am%2C%20I%20am%20interested%20in%20learning%20German."
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-whatsapp transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-secondary font-heading text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/60 hover:text-white text-sm transition-colors no-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-secondary font-heading text-lg font-bold mb-6">Courses</h4>
            <ul className="space-y-4">
              {courseLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/60 hover:text-white text-sm transition-colors no-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-secondary font-heading text-lg font-bold mb-6">Contact Info</h4>
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-secondary mt-1 flex-shrink-0" />
                <p className="text-white/60 text-sm">
                  103, The Grand Monarch, Near Seema Hall,<br />
                  100 Feet Anandnagar Road, Satellite,<br />
                  Ahmedabad – 380015, Gujarat
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-secondary flex-shrink-0" />
                <a href="tel:+919998973263" className="text-white/60 hover:text-white text-sm transition-colors no-underline">
                  +91 9998973263
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-secondary flex-shrink-0" />
                <a href="mailto:dharah2002@gmail.com" className="text-white/60 hover:text-white text-sm transition-colors no-underline">
                  dharah2002@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-secondary flex-shrink-0" />
                <p className="text-white/60 text-sm">Mon–Fri: 9:00 AM – 3:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-8">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Learn German With Dhara Shah | Satellite, Ahmedabad
          </p>
          <p className="text-white/30 text-xs italic font-mono">
            „Sprache ist der Schlüssel zur Welt" — Language is the key to the world
          </p>
        </div>
      </div>

      {/* German Flag Bar */}
      <div className="german-flag-bar" />
    </footer>
  );
}
