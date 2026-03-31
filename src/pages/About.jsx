import { useEffect } from 'react';
import { Award, Users, Lightbulb, Trophy, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const timeline = [
  { year: '2008', text: 'Began teaching German professionally' },
  { year: '2010', text: 'Joined Goethe-Zentrum Ahmedabad as German Language Trainer' },
  { year: '2023', text: '15 years of experience milestone achieved' },
  { year: 'Dec 2023', text: 'Launched "Learn German With Dhara Shah" independently' },
  { year: '2024', text: '100+ students trained, 5-star rating maintained' },
];

const credentials = [
  'Goethe-Zentrum Alumni',
  '15+ Years Experience',
  'A1 to B2 Expert',
  "Ahmedabad's Top Rated",
];

export default function About() {
  useEffect(() => {
    document.title = 'About Dhara Shah | German Language Trainer | Ex Goethe-Zentrum Ahmedabad';
  }, []);

  const heroRef = useScrollReveal();
  const storyLeftRef = useScrollReveal();
  const storyRightRef = useScrollReveal();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary grain-overlay overflow-hidden">
        <div ref={heroRef} className="reveal container-custom section-padding !py-24 relative z-10 text-center">
          <span className="german-accent text-sm tracking-widest uppercase text-secondary">Über uns</span>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            The Teacher Behind Every<br />German Success Story
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Dhara Shah | German Language Trainer | Ex Goethe-Zentrum Ahmedabad
          </p>
        </div>
      </section>

      {/* Instructor Deep-Dive */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div ref={storyLeftRef} className="reveal-left relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/dhara-shah.png"
                  alt="Dhara Shah — German Language Trainer with 15+ years experience"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              {/* Floating credential badges */}
              <div className="flex flex-wrap gap-2 mt-6 justify-center lg:justify-start">
                {credentials.map((cred) => (
                  <span key={cred} className="bg-primary text-white text-xs font-medium px-3 py-1.5 rounded-full">
                    {cred}
                  </span>
                ))}
              </div>
            </div>

            <div ref={storyRightRef} className="reveal-right">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">Dhara Shah</h2>
              <p className="text-secondary font-medium mb-6">German Language Trainer & Consultant</p>

              <div className="space-y-4 text-text-muted leading-relaxed">
                <p>
                  With over 15 years of experience at <strong className="text-text-dark">Goethe-Zentrum Ahmedabad</strong> — Germany's 
                  official cultural and language institute — Dhara Shah has trained hundreds of 
                  students across all proficiency levels.
                </p>
                <p>
                  In December 2023, she launched her own venture, <strong className="text-text-dark">'Learn German With Dhara Shah,'</strong> 
                  bringing her Goethe-quality teaching to smaller, more personal batches right 
                  in the heart of Satellite, Ahmedabad.
                </p>
                <p>
                  Her philosophy is simple: every student learns differently, and every student 
                  deserves attention. That's why she keeps batch sizes small, customises her 
                  approach for each learner, and uses modern, interactive tools to make 
                  German genuinely enjoyable to learn.
                </p>
                <p>
                  Her students don't just pass exams — they move to Germany for Ausbildung, 
                  university, jobs, or to reunite with their spouses. That outcome is what 
                  drives her every day.
                </p>
              </div>

              {/* Teaching Philosophy */}
              <div className="grid sm:grid-cols-3 gap-4 mt-8">
                {[
                  { icon: Users, title: 'Small Batches', desc: 'More Attention' },
                  { icon: Lightbulb, title: 'Interactive Methods', desc: 'Better Retention' },
                  { icon: Trophy, title: 'Goethe-Quality', desc: 'Proven Results' },
                ].map((item) => (
                  <div key={item.title} className="bg-bg-light rounded-xl p-4 text-center">
                    <item.icon className="mx-auto mb-2 text-secondary" size={24} />
                    <div className="font-semibold text-primary text-sm">{item.title}</div>
                    <div className="text-text-muted text-xs">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="german-accent text-sm tracking-widest uppercase">Meine Reise</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2">
              The Journey So Far
            </h2>
          </div>

          <div className="relative max-w-3xl mx-auto">
            {/* Line */}
            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary to-primary md:-translate-x-1/2" />

            {timeline.map((item, i) => {
              const ref = useScrollReveal();
              return (
                <div
                  key={i}
                  ref={ref}
                  className={`reveal relative flex items-start gap-6 mb-10 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } md:gap-0`}
                >
                  {/* Dot */}
                  <div className="absolute left-5 md:left-1/2 w-4 h-4 bg-secondary rounded-full border-4 border-bg-light -translate-x-1/2 z-10 mt-1" />

                  {/* Content */}
                  <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                    <span className="font-mono text-secondary font-bold text-sm">{item.year}</span>
                    <p className="text-text-dark font-medium mt-1">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Institute & Map */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="german-accent text-sm tracking-widest uppercase">Unser Standort</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2">
              Visit Our Institute
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="card">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-secondary mt-1 flex-shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-primary">Address</div>
                    <p className="text-text-muted text-sm">
                      103, The Grand Monarch, Near Seema Hall,<br />
                      100 Feet Anandnagar Road, Satellite,<br />
                      Ahmedabad – 380015, Gujarat
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-secondary flex-shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-primary">Phone / WhatsApp</div>
                    <a href="tel:+919998973263" className="text-text-muted text-sm no-underline hover:text-secondary">+91 9998973263</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="text-secondary flex-shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-primary">Email</div>
                    <a href="mailto:dharah2002@gmail.com" className="text-text-muted text-sm no-underline hover:text-secondary">dharah2002@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="text-secondary flex-shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-primary">Class Hours</div>
                    <p className="text-text-muted text-sm">Mon–Fri: 9:00 AM – 3:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg h-80 lg:h-auto">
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
      </section>
    </>
  );
}
