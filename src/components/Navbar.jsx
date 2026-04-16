import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/about', label: 'About' },
  { to: '/germany-dream', label: 'Germany Dream' },
  { to: '/batches', label: 'Batches' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ onOpenDemo }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-primary/98 shadow-lg backdrop-blur-sm'
          : 'bg-primary'
          }`}
        style={{ paddingBlock: scrolled ? '14px' : '18px' }}
      >
        <div className="container-custom flex items-center justify-between gap-3">
          {/* Logo */}
          <Link to="/" className="flex min-w-0 flex-1 items-center gap-2 text-white no-underline" onClick={() => setIsOpen(false)}>
            <span className="text-xl sm:text-2xl">🇩🇪</span>
            <div className="min-w-0">
              <span className="block truncate font-heading text-lg sm:text-xl font-bold tracking-tight">Dhara Shah</span>
              <span className="block text-xs text-secondary font-mono -mt-1">Learn German</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link text-[15px] font-semibold tracking-wide ${isActive ? 'text-secondary active' : 'text-white hover:text-secondary'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+919998973263" className="text-white hover:text-secondary transition-colors p-2" aria-label="Call us">
              <Phone size={18} />
            </a>
            <button onClick={onOpenDemo} className="btn-gold text-sm !py-2.5 !px-7">
              Book Free Demo
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden shrink-0 text-white p-2 relative z-[60]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-primary z-40 transition-all duration-500 lg:hidden flex flex-col items-center justify-center ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      >
        <div className="flex flex-col items-center gap-6">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-2xl font-heading font-bold transition-all duration-300 no-underline ${isActive ? 'text-secondary' : 'text-white hover:text-secondary'
                }`
              }
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mt-6 flex flex-col items-center gap-4">
            <button
              onClick={() => { onOpenDemo(); setIsOpen(false); }}
              className="btn-gold text-lg"
            >
              Book Free Demo
            </button>
            <a href="tel:+919998973263" className="text-white/60 text-sm flex items-center gap-2">
              <Phone size={16} /> +91 9998973263
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
