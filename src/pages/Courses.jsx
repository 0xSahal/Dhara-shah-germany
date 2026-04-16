import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';
import { courses } from '../data/courses';

const processSteps = [
  {
    number: '01',
    title: 'Welcome & Orientation',
    description:
      "Join our private community and get your digital study materials. We'll outline your learning plan and exam targets.",
  },
  {
    number: '02',
    title: 'Interactive Daily Classes',
    description:
      'Engage in highly interactive sessions Mon-Fri. Focus on speaking, listening, and practical grammar application.',
  },
  {
    number: '03',
    title: 'Continuous Assessment',
    description:
      "Track your progress with weekly tests, speaking modules, and personalized feedback from Dhara ma'am.",
  },
  {
    number: '04',
    title: 'Goethe Exam Readiness',
    description:
      'In the final weeks, we focus strictly on Goethe exam formats, mock papers, and interview preparation to ensure you pass.',
  },
];

function InfoPill({ icon: Icon, label }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 14px',
        borderRadius: '999px',
        border: '1px solid rgba(229,231,235,0.9)',
        background: '#fff',
        fontSize: '0.82rem',
        fontWeight: 700,
        color: 'var(--color-primary)',
      }}
    >
      <Icon size={14} className="text-secondary" />
      {label}
    </div>
  );
}

function CourseCard({ course }) {
  const [showMore, setShowMore] = useState(false);
  const visibleLearnings = showMore ? course.whatYouLearn : course.whatYouLearn.slice(0, 4);

  return (
    <article
      className="courses-card"
      id={`course-${course.id}`}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        height: '100%',
        padding: '32px',
        background: '#fff',
        border: '1px solid rgba(229,231,235,0.9)',
        borderRadius: '28px',
        boxShadow: '0 20px 60px rgba(10,25,49,0.08)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '4px',
          backgroundColor: course.colorKey,
        }}
      />

      <div
        className="courses-card-dual"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '20px',
          paddingBottom: '24px',
          borderBottom: '1px solid rgba(229,231,235,0.9)',
        }}
      >
        <div style={{ flex: '1 1 auto', minWidth: 0 }}>
          <div
            className={`level-badge ${course.badgeClass}`}
            style={{
              width: '64px',
              height: '64px',
              fontSize: '1.35rem',
              boxShadow: `0 12px 30px -12px ${course.colorKey}`,
              marginBottom: '18px',
            }}
          >
            {course.level}
          </div>
          <h3 className="font-heading text-primary" style={{ fontSize: '1.95rem', lineHeight: 1.2, marginBottom: '10px' }}>
            {course.title}
          </h3>
          <p className="text-text-muted" style={{ fontSize: '0.98rem', lineHeight: 1.75 }}>
            {course.subtitle}
          </p>
        </div>

        <div style={{ textAlign: 'right', minWidth: '128px' }}>
          <div className="text-primary" style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>
            {course.price}
          </div>
          <div
            className="text-text-muted"
            style={{
              marginTop: '10px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '6px',
              fontSize: '0.78rem',
              fontWeight: 600,
              background: '#f4f4f5',
              borderRadius: '999px',
              padding: '8px 12px',
            }}
          >
            <Users size={13} className="text-primary/60" />
            {course.studentsEnrolled} enrolled
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <InfoPill icon={Clock} label={course.duration} />
        <InfoPill icon={Calendar} label={course.schedule} />
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 14px',
            borderRadius: '999px',
            background: 'rgba(200,150,12,0.10)',
            color: 'var(--color-secondary)',
            fontSize: '0.82rem',
            fontWeight: 700,
          }}
        >
          <Award size={14} />
          {course.seatsNote}
        </div>
      </div>

      <div
        className="courses-card-dual courses-card-lower"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '20px',
        }}
      >
        <div
          style={{
            background: '#fafafa',
            border: '1px solid rgba(229,231,235,0.9)',
            borderRadius: '22px',
            padding: '22px',
          }}
        >
          <div className="german-accent" style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>
            CEFR Snapshot
          </div>
          <p className="text-text-dark" style={{ fontSize: '0.95rem', lineHeight: 1.75 }}>
            {course.cefrOfficial}
          </p>
        </div>

        <div
          style={{
            background: '#fafafa',
            border: '1px solid rgba(229,231,235,0.9)',
            borderRadius: '22px',
            padding: '22px',
          }}
        >
          <div className="german-accent" style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Upcoming Batches
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {course.batchDates.map((date) => {
              const [label, value] = date.split(': ');
              return (
                <div
                  key={date}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '12px',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: '14px',
                    background: '#fff',
                    border: '1px solid rgba(229,231,235,0.7)',
                    fontSize: '0.84rem',
                  }}
                >
                  <span className="text-text-muted">{label}</span>
                  <span className="text-primary" style={{ fontWeight: 700 }}>
                    {value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className="courses-card-grid-split"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '20px',
          flex: 1,
        }}
      >
        <div
          style={{
            border: '1px solid rgba(229,231,235,0.9)',
            borderRadius: '22px',
            padding: '24px',
            background: '#fff',
          }}
        >
          <h4
            className="text-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px' }}
          >
            <BookOpen size={18} className="text-secondary" />
            Key Learnings
          </h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {visibleLearnings.map((item) => (
              <li key={item} className="text-text-muted" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '0.92rem', lineHeight: 1.7 }}>
                <CheckCircle size={16} style={{ color: course.colorKey, flexShrink: 0, marginTop: '4px' }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {course.whatYouLearn.length > 4 && (
            <button
              onClick={() => setShowMore(!showMore)}
              style={{
                marginTop: '18px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                borderRadius: '999px',
                background: 'rgba(200,150,12,0.10)',
                color: 'var(--color-secondary)',
                fontSize: '0.9rem',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {showMore ? (
                <>
                  See Less <ChevronUp size={14} />
                </>
              ) : (
                <>
                  + {course.whatYouLearn.length - 4} More Topics <ChevronDown size={14} />
                </>
              )}
            </button>
          )}
        </div>

        <div className="courses-card-side" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              border: '1px solid rgba(229,231,235,0.9)',
              borderRadius: '22px',
              padding: '22px',
              background: 'linear-gradient(180deg, rgba(248,245,238,0.95), #fff)',
            }}
          >
            <div className="german-accent" style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>
              Best For
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {course.whoIsItFor.map((item) => (
                <li key={item} className="text-text-muted" style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  <span style={{ color: course.colorKey, fontWeight: 700 }}>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            style={{
              borderLeft: `3px solid ${course.colorKey}`,
              background: '#fff',
              borderRadius: '0 18px 18px 0',
              padding: '8px 0 8px 18px',
            }}
          >
            <p className="text-text-muted" style={{ fontStyle: 'italic', fontSize: '0.94rem', lineHeight: 1.7 }}>
              "{course.testimonials[0].text}"
            </p>
            <div className="text-primary" style={{ marginTop: '10px', fontSize: '0.82rem', fontWeight: 700 }}>
              {course.testimonials[0].author}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 'auto',
          paddingTop: '24px',
          borderTop: '1px solid rgba(229,231,235,0.9)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
        }}
      >
        <Link to={`/courses/${course.id}`} className="btn-gold" style={{ flex: '1 1 220px', justifyContent: 'center' }}>
          Enquire Now <ArrowRight size={16} />
        </Link>
        <a
          href="https://wa.me/919998973263?text=Hi%2C%20I%20want%20to%20enquire%20about%20the%20German%20course."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          style={{
            flex: '1 1 220px',
            justifyContent: 'center',
            color: 'var(--color-primary)',
            borderColor: 'rgba(229,231,235,0.95)',
            background: '#fff',
          }}
        >
          WhatsApp Us
        </a>
      </div>
    </article>
  );
}

export default function Courses() {
  useEffect(() => {
    document.title = 'German Courses A1–B2 Ahmedabad | Learn German With Dhara Shah';
    window.scrollTo(0, 0);
  }, []);

  const heroRef = useScrollReveal();
  const pathwayRef = useScrollReveal();
  const cardsRef = useScrollReveal();
  const tableRef = useScrollReveal();
  const processRef = useScrollReveal();
  const ctaRef = useScrollReveal();

  return (
    <div className="bg-bg-light min-h-screen">
      <section
        className="relative overflow-hidden bg-primary grain-overlay"
        style={{ marginTop: '-96px', padding: '140px 0 96px' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 right-[-8%] h-80 w-80 rounded-full bg-secondary/12 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-8%] h-72 w-72 rounded-full bg-white/6 blur-3xl" />
        </div>

        <div ref={heroRef} className="reveal container-custom relative z-10">
          <div
            className="courses-hero-grid"
            style={{
              maxWidth: '1160px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.15fr) minmax(320px, 0.85fr)',
              gap: '40px',
              alignItems: 'center',
            }}
          >
            <div>
              <div className="german-accent" style={{ fontSize: '0.82rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '18px' }}>
                Unsere Kurse
              </div>
              <h1 className="font-heading text-white" style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', lineHeight: 1.02, marginBottom: '22px' }}>
                Master German
                <br />
                <span className="text-secondary">from A1 to B2</span>
              </h1>
              <p className="text-white/75" style={{ maxWidth: '700px', fontSize: '1.12rem', lineHeight: 1.85, marginBottom: '32px' }}>
                Structured, Goethe-aligned language training built for students, professionals, and Germany-bound aspirants who want real fluency with expert guidance.
              </p>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '28px' }}>
                <a href="#course-grid" className="btn-gold">
                  Explore Courses
                </a>
                <a href="#level-matrix" className="btn-outline">
                  Compare Levels
                </a>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {[
                  '15+ years teaching experience',
                  'Goethe-aligned course structure',
                  'Small batches, personal attention',
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 14px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.88)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span className="text-secondary">•</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03))',
                border: '1px solid rgba(255,255,255,0.10)',
                borderRadius: '32px',
                padding: '28px',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="german-accent" style={{ fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>
                Premium Course Ladder
              </div>
              <div style={{ display: 'grid', gap: '14px' }}>
                {courses.map((course) => (
                  <div
                    key={course.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '64px 1fr auto',
                      gap: '14px',
                      alignItems: 'center',
                      padding: '14px',
                      borderRadius: '22px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <div
                      className={`level-badge ${course.badgeClass}`}
                      style={{ width: '56px', height: '56px', fontSize: '1.1rem' }}
                    >
                      {course.level}
                    </div>
                    <div>
                      <div className="text-white" style={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>
                        {course.shortTitle}
                      </div>
                      <div className="text-white/60" style={{ fontSize: '0.82rem', marginTop: '4px' }}>
                        {course.duration} • {course.schedule}
                      </div>
                    </div>
                    <div className="text-secondary" style={{ fontWeight: 700 }}>
                      {course.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white" style={{ padding: '88px 0 56px' }}>
        <div ref={pathwayRef} className="container-custom">
          <div className="text-center" style={{ maxWidth: '720px', margin: '0 auto 42px' }}>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              The Journey
            </span>
            <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}>
              Your Pathway to Fluency
            </h2>
            <p className="text-text-muted" style={{ fontSize: '1.02rem', lineHeight: 1.85 }}>
              Learn German systematically through the CEFR ladder, with each level building practical communication, exam confidence, and real-world readiness.
            </p>
          </div>

          <div
            className="courses-pathway-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '22px',
              maxWidth: '1080px',
              margin: '0 auto',
            }}
          >
            {courses.map((course) => (
              <div
                key={course.id}
                style={{
                  background: '#fff',
                  border: '1px solid rgba(229,231,235,0.9)',
                  borderRadius: '26px',
                  padding: '28px 22px',
                  textAlign: 'center',
                  boxShadow: '0 12px 40px rgba(10,25,49,0.05)',
                }}
              >
                <div
                  className={`level-badge ${course.badgeClass}`}
                  style={{ width: '68px', height: '68px', fontSize: '1.25rem', margin: '0 auto 18px' }}
                >
                  {course.level}
                </div>
                <div className="text-primary" style={{ fontWeight: 700, fontSize: '1.18rem', lineHeight: 1.3, marginBottom: '8px' }}>
                  {course.shortTitle}
                </div>
                <div className="text-text-muted" style={{ fontSize: '0.86rem', lineHeight: 1.7, marginBottom: '16px' }}>
                  {course.shortDesc}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 14px',
                    borderRadius: '999px',
                    background: '#f8f8f8',
                    border: '1px solid rgba(229,231,235,0.9)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'var(--color-primary)',
                  }}
                >
                  <Clock size={14} className="text-secondary" />
                  {course.duration}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="course-grid" className="bg-bg-light" style={{ padding: '56px 0 88px' }}>
        <div ref={cardsRef} className="container-custom">
          <div className="text-center" style={{ maxWidth: '760px', margin: '0 auto 52px' }}>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Premium Course Lineup
            </span>
            <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.9rem)' }}>
              Choose Your Level
            </h2>
            <p className="text-text-muted" style={{ fontSize: '1.05rem', lineHeight: 1.9 }}>
              Every level is designed as a complete learning experience with clear outcomes, structured batch timing, and exam-focused progression.
            </p>
          </div>

          <div
            className="course-card-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '28px',
              maxWidth: '1120px',
              margin: '0 auto',
            }}
          >
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="level-matrix"
        className="relative overflow-hidden bg-primary grain-overlay"
        style={{ padding: '96px 0' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute right-[-10%] top-0 h-full w-[38%] bg-white/3 skew-x-[-18deg]" />
        </div>

        <div ref={tableRef} className="container-custom relative z-10">
          <div className="text-center" style={{ maxWidth: '760px', margin: '0 auto 42px' }}>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Level Matrix
            </span>
            <h2 className="font-heading text-white" style={{ fontSize: 'clamp(2.3rem, 4.4vw, 4rem)' }}>
              Compare Course Levels
            </h2>
            <p className="text-white/70" style={{ fontSize: '1.02rem', lineHeight: 1.9 }}>
              Detailed breakdown to help you find the perfect starting point, compare expectations clearly, and choose the course that matches your current level.
            </p>
          </div>

          <div
            className="compare-table-shell"
            style={{
              maxWidth: '1040px',
              margin: '0 auto',
              borderRadius: '28px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.10)',
              boxShadow: '0 24px 70px rgba(0,0,0,0.25)',
              background: 'rgba(255,255,255,0.04)',
            }}
          >
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', minWidth: '940px', borderCollapse: 'separate', borderSpacing: 0 }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <th
                      className="font-heading text-white"
                      style={{ padding: '22px 20px', textAlign: 'left', fontSize: '1.15rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
                    >
                      Key Features
                    </th>
                    {courses.map((course) => (
                      <th
                        key={course.id}
                        style={{
                          padding: '22px 18px',
                          textAlign: 'center',
                          borderLeft: '1px solid rgba(255,255,255,0.06)',
                          borderBottom: '1px solid rgba(255,255,255,0.08)',
                          position: 'relative',
                        }}
                      >
                        <div
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '3px',
                            backgroundColor: course.colorKey,
                          }}
                        />
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            background: '#fff',
                            color: 'var(--color-primary)',
                            fontWeight: 700,
                            marginBottom: '12px',
                          }}
                        >
                          {course.level}
                        </div>
                        <div className="text-white" style={{ fontWeight: 700, lineHeight: 1.35 }}>
                          {course.shortTitle}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      label: 'Goal',
                      icon: <Target size={16} className="text-secondary" />,
                      cells: courses.map((course) => course.outcomes[0]),
                    },
                    {
                      label: 'Duration',
                      icon: <Clock size={16} className="text-secondary" />,
                      cells: courses.map((course) => course.duration),
                      strong: true,
                    },
                    {
                      label: 'Investment',
                      icon: <span className="text-secondary">₹</span>,
                      cells: courses.map((course) => course.price),
                      highlight: true,
                    },
                    {
                      label: 'Prerequisites',
                      icon: <MapPin size={16} className="text-secondary" />,
                      cells: courses.map((course) => course.prerequisites),
                    },
                    {
                      label: 'Exam Prep',
                      icon: <Zap size={16} className="text-secondary" />,
                      cells: courses.map((course) => `Goethe ${course.level}`),
                      banded: true,
                    },
                  ].map((row, index) => (
                    <tr key={row.label} style={{ background: index % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                      <td
                        style={{
                          padding: '18px 20px',
                          color: 'rgba(255,255,255,0.84)',
                          borderBottom: '1px solid rgba(255,255,255,0.06)',
                          whiteSpace: 'nowrap',
                          fontWeight: 600,
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          {row.icon}
                          {row.label}
                        </span>
                      </td>
                      {row.cells.map((cell, cellIndex) => (
                        <td
                          key={`${row.label}-${courses[cellIndex].id}`}
                          style={{
                            padding: '18px 18px',
                            textAlign: 'center',
                            color: row.strong ? '#fff' : 'rgba(255,255,255,0.76)',
                            fontWeight: row.strong ? 700 : row.highlight ? 700 : 500,
                            fontSize: row.highlight ? '1.15rem' : '0.92rem',
                            borderLeft: '1px solid rgba(255,255,255,0.06)',
                            borderBottom: '1px solid rgba(255,255,255,0.06)',
                            background: row.banded ? 'rgba(200,150,12,0.09)' : 'transparent',
                          }}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center" style={{ marginTop: '34px' }}>
            <p className="text-white/60" style={{ marginBottom: '20px' }}>
              Still not sure which level is right for you?
            </p>
            <a
              href="https://wa.me/919998973263?text=Hi%2C%20I%20need%20help%20choosing%20the%20right%20German%20level."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              Get a Free Assessment
            </a>
          </div>
        </div>
      </section>

      <section id="timeline" className="bg-white" style={{ padding: '96px 0' }}>
        <div ref={processRef} className="container-custom">
          <div className="text-center" style={{ maxWidth: '700px', margin: '0 auto 48px' }}>
            <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              The Process
            </span>
            <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.3rem, 4vw, 3.8rem)' }}>
              What Happens After Enrollment?
            </h2>
            <p className="text-text-muted" style={{ fontSize: '1.02rem', lineHeight: 1.85 }}>
              A polished 4-step learning journey that takes you from orientation to exam confidence with structured support at every stage.
            </p>
          </div>

          <div
            className="how-it-works-grid"
            style={{
              maxWidth: '1080px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '24px',
            }}
          >
            {processSteps.map((step, index) => (
              <div
                key={step.number}
                style={{
                  background: index % 2 === 0 ? '#fff' : 'var(--color-bg-light)',
                  border: '1px solid rgba(229,231,235,0.9)',
                  borderRadius: '26px',
                  padding: '28px',
                  position: 'relative',
                  boxShadow: '0 14px 34px rgba(10,25,49,0.05)',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    right: '20px',
                    top: '16px',
                    fontSize: '3rem',
                    fontWeight: 800,
                    color: 'rgba(10,25,49,0.06)',
                    lineHeight: 1,
                  }}
                >
                  {step.number}
                </div>
                <h3 className="text-primary" style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '10px' }}>
                  {step.title}
                </h3>
                <p className="text-text-muted" style={{ fontSize: '0.96rem', lineHeight: 1.8 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-light" style={{ padding: '0 0 96px' }}>
        <div ref={ctaRef} className="container-custom">
          <div
            className="bg-primary grain-overlay relative overflow-hidden"
            style={{
              borderRadius: '34px',
              padding: '56px 32px',
              textAlign: 'center',
              boxShadow: '0 28px 70px rgba(10,25,49,0.18)',
            }}
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute left-[-5%] top-[-20%] h-52 w-52 rounded-full bg-secondary/10 blur-3xl" />
              <div className="absolute right-[-5%] bottom-[-20%] h-52 w-52 rounded-full bg-white/8 blur-3xl" />
            </div>
            <div className="relative z-10" style={{ maxWidth: '760px', margin: '0 auto' }}>
              <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Next Step
              </span>
              <h2 className="font-heading text-white" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}>
                Ready to start your German journey?
              </h2>
              <p className="text-white/72" style={{ fontSize: '1.05rem', lineHeight: 1.9, marginBottom: '28px' }}>
                Join hundreds of students who have cleared Goethe exams, prepared for Ausbildung, and moved one step closer to Germany with structured expert-led guidance.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <a
                  href="https://wa.me/919998973263?text=Hi%2C%20I%20want%20to%20enroll%20in%20a%20German%20course."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  Contact Us Now
                </a>
                <a href="#course-grid" className="btn-outline">
                  Revisit Courses
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
