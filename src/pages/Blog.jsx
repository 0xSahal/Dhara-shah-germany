import { useEffect } from 'react';
import { ArrowRight, BookOpen, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogs';

const categoryColors = {
  Career: {
    background: 'rgba(59,130,246,0.12)',
    color: '#2563eb',
  },
  Germany: {
    background: 'rgba(16,185,129,0.12)',
    color: '#059669',
  },
  Learning: {
    background: 'rgba(139,92,246,0.12)',
    color: '#7c3aed',
  },
  'Exam Tips': {
    background: 'rgba(245,158,11,0.14)',
    color: '#d97706',
  },
};

function CategoryBadge({ category }) {
  const palette = categoryColors[category] || {
    background: 'rgba(148,163,184,0.14)',
    color: '#475569',
  };

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 12px',
        borderRadius: '999px',
        background: palette.background,
        color: palette.color,
        fontSize: '0.78rem',
        fontWeight: 700,
        lineHeight: 1,
      }}
    >
      {category}
    </span>
  );
}

function PostMeta({ post, light = false }) {
  const color = light ? 'rgba(255,255,255,0.70)' : 'var(--color-text-muted)';

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color, fontSize: '0.82rem' }}>
        <Clock size={13} />
        {post.readTime}
      </span>
      <span style={{ color, fontSize: '0.82rem' }}>{post.date}</span>
    </div>
  );
}

function EditorialCard({ post, compact = false }) {
  return (
    <Link to={`/blog/${post.id}`} className="no-underline group" style={{ display: 'block', height: '100%' }}>
      <article
        style={{
          background: '#fff',
          border: '1px solid rgba(229,231,235,0.9)',
          borderRadius: compact ? '24px' : '28px',
          overflow: 'hidden',
          boxShadow: '0 18px 50px rgba(10,25,49,0.06)',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        <div style={{ height: compact ? '220px' : '250px', overflow: 'hidden' }}>
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div style={{ padding: compact ? '24px' : '28px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
            <CategoryBadge category={post.category} />
            <PostMeta post={post} />
          </div>

          <div style={{ flex: 1 }}>
            <h3
              className="font-heading text-primary group-hover:text-secondary transition-colors"
              style={{
                fontSize: compact ? '1.4rem' : '1.6rem',
                lineHeight: 1.15,
                marginBottom: '10px',
              }}
            >
              {post.title}
            </h3>
            <p className="text-text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.8 }}>
              {post.excerpt}
            </p>
          </div>

          <div className="text-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.92rem' }}>
            Read Article <ArrowRight size={16} />
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog | German Learning Tips & Germany Guides | Dhara Shah';
    window.scrollTo(0, 0);
  }, []);

  const featured = blogPosts[0];
  const remainingPosts = blogPosts.slice(1);
  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));

  return (
    <div className="bg-bg-light min-h-screen">
      <section
        className="relative overflow-hidden bg-primary grain-overlay"
        style={{ marginTop: '-96px', padding: '148px 0 96px' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-secondary/12 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-8%] h-72 w-72 rounded-full bg-white/6 blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div
            className="blog-hero-grid"
            style={{
              maxWidth: '1160px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.05fr) minmax(320px, 0.95fr)',
              gap: '38px',
              alignItems: 'center',
            }}
          >
            <div>
              <div className="german-accent" style={{ fontSize: '0.82rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Unser Blog
              </div>
              <h1 className="font-heading text-white" style={{ fontSize: 'clamp(3rem, 5.8vw, 5.2rem)', lineHeight: 1.03, marginBottom: '22px' }}>
                German Learning Tips
                <br />
                <span className="text-secondary">& Germany Guides</span>
              </h1>
              <p className="text-white/72" style={{ maxWidth: '700px', fontSize: '1.06rem', lineHeight: 1.9, marginBottom: '30px' }}>
                Expert insights on learning German, preparing for exams, and building a practical path toward Germany. Clear articles, actionable guidance, and no fluff.
              </p>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '26px' }}>
                <a href="#featured-story" className="btn-gold">
                  Explore Featured Story
                </a>
                <a href="#latest-articles" className="btn-outline">
                  Browse All Articles
                </a>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {[
                  `${blogPosts.length} curated articles`,
                  `${categories.length} key topic areas`,
                  'Practical exam and Germany guidance',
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
                      fontSize: '0.86rem',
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
                background: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))',
                border: '1px solid rgba(255,255,255,0.10)',
                borderRadius: '32px',
                padding: '28px',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="german-accent" style={{ fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>
                Reading Themes
              </div>
              <div style={{ display: 'grid', gap: '14px' }}>
                {categories.map((category) => (
                  <div
                    key={category}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '56px 1fr',
                      gap: '14px',
                      alignItems: 'center',
                      padding: '14px',
                      borderRadius: '22px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '18px',
                        background: 'rgba(255,255,255,0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-secondary)',
                      }}
                    >
                      {category === 'Career' ? <Sparkles size={24} /> : category === 'Germany' ? <ArrowRight size={24} /> : <BookOpen size={24} />}
                    </div>
                    <div>
                      <div className="text-white" style={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>
                        {category}
                      </div>
                      <div className="text-white/60" style={{ fontSize: '0.84rem', marginTop: '4px' }}>
                        {blogPosts.filter((post) => post.category === category).length} article{blogPosts.filter((post) => post.category === category).length > 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {featured && (
        <section id="featured-story" className="bg-white" style={{ padding: '88px 0 56px' }}>
          <div className="container-custom">
            <div className="text-center" style={{ maxWidth: '760px', margin: '0 auto 44px' }}>
              <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Featured Story
              </span>
              <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.3rem, 4vw, 3.8rem)' }}>
                Start with the most important conversation
              </h2>
              <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.9 }}>
                A highlighted article for readers exploring what German can unlock for careers, education, and long-term plans.
              </p>
            </div>

            <Link to={`/blog/${featured.id}`} className="no-underline group" style={{ display: 'block', maxWidth: '1120px', margin: '0 auto' }}>
              <article
                className="blog-feature-grid"
                style={{
                  background: '#fff',
                  border: '1px solid rgba(229,231,235,0.9)',
                  borderRadius: '32px',
                  overflow: 'hidden',
                  boxShadow: '0 24px 60px rgba(10,25,49,0.08)',
                  display: 'grid',
                  gridTemplateColumns: 'minmax(320px, 0.95fr) minmax(0, 1.05fr)',
                  minHeight: '460px',
                }}
              >
                <div style={{ minHeight: '100%' }}>
                  <img
                    src={featured.image}
                    alt={featured.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div style={{ padding: '38px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginBottom: '22px' }}>
                    <CategoryBadge category={featured.category} />
                    <PostMeta post={featured} />
                  </div>

                  <h2 className="font-heading text-primary group-hover:text-secondary transition-colors" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', lineHeight: 1.06, marginBottom: '18px' }}>
                    {featured.title}
                  </h2>
                  <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.9, marginBottom: '24px' }}>
                    {featured.excerpt}
                  </p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                      gap: '12px',
                      marginBottom: '28px',
                    }}
                    className="blog-feature-metrics"
                  >
                    {[
                      { label: 'Category', value: featured.category },
                      { label: 'Read Time', value: featured.readTime },
                      { label: 'Published', value: featured.date },
                    ].map((item) => (
                      <div
                        key={item.label}
                        style={{
                          padding: '14px 16px',
                          borderRadius: '18px',
                          background: 'var(--color-bg-light)',
                          border: '1px solid rgba(229,231,235,0.9)',
                        }}
                      >
                        <div className="text-text-muted" style={{ fontSize: '0.76rem', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          {item.label}
                        </div>
                        <div className="text-primary" style={{ fontWeight: 700, fontSize: '0.92rem', lineHeight: 1.4 }}>
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontWeight: 700, fontSize: '1rem' }}>
                    Read Featured Article <ArrowRight size={18} />
                  </div>
                </div>
              </article>
            </Link>
          </div>
        </section>
      )}

      <section id="latest-articles" className="bg-bg-light" style={{ padding: '32px 0 88px' }}>
        <div className="container-custom">
          <div
            className="blog-body-grid"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 280px',
              gap: '28px',
              alignItems: 'start',
            }}
          >
            <div>
              <div style={{ maxWidth: '720px', marginBottom: '28px' }}>
                <span className="section-sublabel german-accent" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  Latest Articles
                </span>
                <h2 className="font-heading text-primary" style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)', textAlign: 'left' }}>
                  Read by goal, exam, or Germany pathway
                </h2>
                <p className="text-text-muted" style={{ fontSize: '1rem', lineHeight: 1.85 }}>
                  Browse practical reads covering career decisions, CEFR levels, German exams, and pathways to Germany.
                </p>
              </div>

              <div
                className="blog-card-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '24px',
                }}
              >
                {remainingPosts.map((post) => (
                  <EditorialCard key={post.id} post={post} compact />
                ))}
              </div>
            </div>

            <aside
              style={{
                background: '#fff',
                border: '1px solid rgba(229,231,235,0.9)',
                borderRadius: '28px',
                padding: '24px',
                boxShadow: '0 18px 50px rgba(10,25,49,0.06)',
                position: 'sticky',
                top: '112px',
              }}
            >
              <div className="german-accent" style={{ fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
                Browse Topics
              </div>
              <h3 className="font-heading text-primary" style={{ fontSize: '1.55rem', lineHeight: 1.15, marginBottom: '12px' }}>
                Explore the blog by theme
              </h3>
              <p className="text-text-muted" style={{ fontSize: '0.92rem', lineHeight: 1.8, marginBottom: '18px' }}>
                Start where your current goal is most urgent and move deeper from there.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                {categories.map((category) => (
                  <div
                    key={category}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      padding: '12px 14px',
                      borderRadius: '18px',
                      background: 'var(--color-bg-light)',
                      border: '1px solid rgba(229,231,235,0.9)',
                    }}
                  >
                    <CategoryBadge category={category} />
                    <span className="text-primary" style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                      {blogPosts.filter((post) => post.category === category).length}
                    </span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="btn-gold w-full justify-center">
                Ask About Your Goal
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
