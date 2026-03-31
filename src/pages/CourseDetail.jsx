import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Clock, Calendar, CheckCircle, Phone, MessageCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';
import { courses } from '../data/courses';

export default function CourseDetail({ onOpenDemo }) {
  const { level } = useParams();
  const course = courses.find((c) => c.id === level);

  useEffect(() => {
    if (course) {
      document.title = `${course.title} | German Course Ahmedabad | Dhara Shah`;
    }
  }, [course]);

  if (!course) return <Navigate to="/courses" replace />;

  const currentIndex = courses.findIndex((c) => c.id === level);
  const prevCourse = currentIndex > 0 ? courses[currentIndex - 1] : null;
  const nextCourse = currentIndex < courses.length - 1 ? courses[currentIndex + 1] : null;

  const heroRef = useScrollReveal();
  const detailRef = useScrollReveal();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary grain-overlay overflow-hidden">
        <div ref={heroRef} className="reveal container-custom section-padding !py-24 relative z-10">
          <Link to="/courses" className="inline-flex items-center gap-1.5 text-white/60 text-sm mb-6 hover:text-white transition-colors no-underline">
            <ArrowLeft size={16} /> Back to All Courses
          </Link>
          <div className="flex items-center gap-5">
            <div className={`level-badge ${course.badgeClass} !w-20 !h-20 !text-2xl`}>
              {course.level}
            </div>
            <div>
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-white">{course.title}</h1>
              <p className="text-white/60 text-lg mt-1">{course.subtitle}</p>
              <div className="flex items-center gap-4 mt-3 text-white/50 text-sm">
                <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> {course.schedule}</span>
                <span className="bg-secondary/20 text-secondary px-2 py-0.5 rounded-full text-xs font-medium">Limited Seats</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Details */}
      <section className="section-padding bg-white">
        <div ref={detailRef} className="reveal container-custom">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* What you'll learn */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-primary mb-6">What You'll Learn</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {course.whatYouLearn.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 bg-bg-light rounded-xl p-4">
                      <CheckCircle size={20} className="text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-text-dark">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcomes */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-primary mb-6">After This Course, You Can</h2>
                <div className="space-y-3">
                  {course.outcomes.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 font-mono font-bold text-secondary text-sm">
                        {i + 1}
                      </span>
                      <span className="text-text-muted pt-1">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Who is it for */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-primary mb-6">Who Is This Course For?</h2>
                <div className="space-y-3">
                  {course.whoIsItFor.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <ArrowRight size={18} className="text-secondary mt-0.5 flex-shrink-0" />
                      <span className="text-text-muted">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Enroll Card */}
              <div className="card !bg-primary text-white sticky top-24">
                <h3 className="font-heading text-xl font-bold mb-4">Enroll in {course.level}</h3>
                <div className="space-y-3 text-white/70 text-sm mb-6">
                  <div className="flex justify-between">
                    <span>Duration</span>
                    <span className="text-white font-medium">{course.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Schedule</span>
                    <span className="text-white font-medium">{course.schedule}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mode</span>
                    <span className="text-white font-medium">Online + Offline</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Batch Size</span>
                    <span className="text-white font-medium">Small Groups</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Materials</span>
                    <span className="text-white font-medium">Included</span>
                  </div>
                </div>

                <button onClick={onOpenDemo} className="btn-gold w-full justify-center mb-3">
                  Book Free Demo
                </button>
                <a href="tel:+919998973263" className="btn-outline w-full justify-center text-sm">
                  <Phone size={16} /> Call +91 9998973263
                </a>
                <a
                  href="https://wa.me/919998973263"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-white/50 text-sm mt-4 hover:text-whatsapp transition-colors no-underline"
                >
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Navigation */}
      <section className="bg-bg-light py-10">
        <div className="container-custom flex items-center justify-between">
          {prevCourse ? (
            <Link to={`/courses/${prevCourse.id}`} className="flex items-center gap-2 text-text-muted hover:text-primary transition-colors no-underline">
              <ArrowLeft size={18} />
              <div>
                <div className="text-xs opacity-60">Previous</div>
                <div className="font-semibold">{prevCourse.level} — {prevCourse.subtitle}</div>
              </div>
            </Link>
          ) : <div />}
          {nextCourse ? (
            <Link to={`/courses/${nextCourse.id}`} className="flex items-center gap-2 text-text-muted hover:text-primary transition-colors text-right no-underline">
              <div>
                <div className="text-xs opacity-60">Next</div>
                <div className="font-semibold">{nextCourse.level} — {nextCourse.subtitle}</div>
              </div>
              <ArrowRight size={18} />
            </Link>
          ) : <div />}
        </div>
      </section>
    </>
  );
}
