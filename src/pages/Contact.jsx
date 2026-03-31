import { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle, Facebook, Send, CheckCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact Dhara Shah | German Classes Satellite Ahmedabad';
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

  const heroRef = useScrollReveal();
  const formRef = useScrollReveal();
  const infoRef = useScrollReveal();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary grain-overlay overflow-hidden">
        <div ref={heroRef} className="reveal container-custom section-padding !py-24 relative z-10 text-center">
          <span className="german-accent text-sm tracking-widest uppercase text-secondary">Kontakt</span>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            Let's Get You Started
          </h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Have questions? Want to enroll? Fill out the form or contact us directly.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div ref={formRef} className="reveal-left lg:col-span-3">
              <div className="card">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h2 className="font-heading text-2xl font-bold text-primary mb-2">Send Us a Message</h2>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-text-dark mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-sm font-medium text-text-dark mb-1.5">
                          Phone Number * <span className="text-text-muted font-normal">(WhatsApp preferred)</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 9876543210"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-text-dark mb-1.5">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-sm"
                      />
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="contact-level" className="block text-sm font-medium text-text-dark mb-1.5">
                          Current Level
                        </label>
                        <select
                          id="contact-level"
                          name="level"
                          value={formData.level}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary outline-none transition-all text-sm appearance-none"
                        >
                          <option>Absolute Beginner</option>
                          <option>A1</option>
                          <option>A2</option>
                          <option>B1</option>
                          <option>B2</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="contact-goal" className="block text-sm font-medium text-text-dark mb-1.5">
                          Goal
                        </label>
                        <select
                          id="contact-goal"
                          name="goal"
                          value={formData.goal}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary outline-none transition-all text-sm appearance-none"
                        >
                          <option>Study in Germany</option>
                          <option>Ausbildung</option>
                          <option>Job</option>
                          <option>Spouse Visa</option>
                          <option>Opportunity Card</option>
                          <option>Just Learning</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="contact-batch" className="block text-sm font-medium text-text-dark mb-1.5">
                          Preferred Batch
                        </label>
                        <select
                          id="contact-batch"
                          name="batch"
                          value={formData.batch}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary outline-none transition-all text-sm appearance-none"
                        >
                          <option>Morning 9-11am</option>
                          <option>Afternoon 1-3pm</option>
                          <option>Custom</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-text-dark mb-1.5">
                        Message <span className="text-text-muted font-normal">(optional)</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Any specific questions or requirements..."
                        className="w-full px-4 py-3 rounded-xl border border-border bg-bg-light focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-sm resize-none"
                      />
                    </div>

                    <button type="submit" className="btn-gold text-base">
                      <Send size={18} /> Send Message
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={36} className="text-success" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                      Message Sent! 🎉
                    </h3>
                    <p className="text-text-muted mb-6">
                      Thank you, <strong>{formData.name}</strong>! We'll get back to you within 24 hours.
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

            {/* Contact Details */}
            <div ref={infoRef} className="reveal-right lg:col-span-2 space-y-6">
              <div className="card">
                <h3 className="font-heading text-xl font-bold text-primary mb-6">Contact Details</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-secondary" />
                    </div>
                    <div>
                      <div className="font-semibold text-primary text-sm">Address</div>
                      <p className="text-text-muted text-sm">
                        103, The Grand Monarch, Near Seema Hall,<br />
                        100 Feet Anandnagar Road, Satellite,<br />
                        Ahmedabad – 380015, Gujarat
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Phone size={20} className="text-secondary" />
                    </div>
                    <div>
                      <div className="font-semibold text-primary text-sm">Phone / WhatsApp</div>
                      <a href="tel:+919998973263" className="text-text-muted text-sm no-underline hover:text-secondary transition-colors">
                        +91 9998973263
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Mail size={20} className="text-secondary" />
                    </div>
                    <div>
                      <div className="font-semibold text-primary text-sm">Email</div>
                      <a href="mailto:dharah2002@gmail.com" className="text-text-muted text-sm no-underline hover:text-secondary transition-colors">
                        dharah2002@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Clock size={20} className="text-secondary" />
                    </div>
                    <div>
                      <div className="font-semibold text-primary text-sm">Class Hours</div>
                      <p className="text-text-muted text-sm">Mon–Fri: 9:00 AM – 3:00 PM</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="font-semibold text-primary text-sm mb-3">Follow Us</div>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://www.instagram.com/learn_german_with_dhara_shah/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-secondary transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram size={18} />
                    </a>
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-secondary transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook size={18} />
                    </a>
                    <a
                      href="https://wa.me/919998973263"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-whatsapp transition-colors"
                      aria-label="WhatsApp"
                    >
                      <MessageCircle size={18} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden shadow-lg h-64">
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
      </section>
    </>
  );
}
