import { useState } from 'react';
import { X, CheckCircle, MessageCircle } from 'lucide-react';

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
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={handleClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-text-muted hover:text-text-dark transition-colors"
          aria-label="Close"
        >
          <X size={24} />
        </button>

        {!submitted ? (
          <>
            <div className="text-center mb-6">
              <span className="text-4xl mb-3 block">🇩🇪</span>
              <h2 className="font-heading text-2xl font-bold text-primary mb-2">
                Book Your FREE Demo Class
              </h2>
              <p className="text-text-muted text-sm">
                Experience Dhara Ma'am's teaching for free — no commitment, no payment required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="demo-name" className="block text-sm font-medium text-text-dark mb-1.5">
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
                  className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-sm"
                />
              </div>

              <div>
                <label htmlFor="demo-whatsapp" className="block text-sm font-medium text-text-dark mb-1.5">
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
                  className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="demo-level" className="block text-sm font-medium text-text-dark mb-1.5">
                    Current Level
                  </label>
                  <select
                    id="demo-level"
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary outline-none transition-all text-sm appearance-none"
                  >
                    <option>Beginner</option>
                    <option>A1</option>
                    <option>A2</option>
                    <option>B1+</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="demo-time" className="block text-sm font-medium text-text-dark mb-1.5">
                    Preferred Time
                  </label>
                  <select
                    id="demo-time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary outline-none transition-all text-sm appearance-none"
                  >
                    <option>Morning</option>
                    <option>Afternoon</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-gold w-full justify-center text-base mt-2">
                Confirm My Free Demo
              </button>

              <p className="text-center text-text-muted text-xs">
                No credit card. No commitment. Just German.
              </p>
            </form>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={36} className="text-success" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-primary mb-2">
              Vielen Dank! 🎉
            </h3>
            <p className="text-text-muted mb-6">
              Thank you, <strong>{formData.name}</strong>! We'll contact you on WhatsApp shortly 
              to confirm your free demo class.
            </p>
            <a
              href={`https://wa.me/919998973263?text=Hi%20Dhara%20Ma'am%2C%20I%20am%20${encodeURIComponent(formData.name)}%20and%20I'd%20like%20to%20book%20a%20free%20demo%20class.%20My%20level%3A%20${formData.level}%2C%20Preferred%20time%3A%20${formData.time}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-whatsapp text-white font-semibold px-6 py-3 rounded-full hover:bg-whatsapp/90 transition-colors no-underline"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp Now
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
