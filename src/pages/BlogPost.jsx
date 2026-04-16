import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, CheckCircle, Clock, MessageCircle } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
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

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.id === slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Learn German With Dhara Shah Blog`;
      window.scrollTo(0, 0);
    }
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const renderContent = (content) => {
    const lines = content.trim().split('\n');
    const html = lines
      .map((line, i) => {
        if (line.startsWith('### ')) {
          return `<h3 class="font-heading text-primary mt-10 mb-3" style="font-size:1.55rem;line-height:1.2;">${line.slice(4)}</h3>`;
        }
        if (line.startsWith('## ')) {
          return `<h2 class="font-heading text-primary mt-12 mb-4" style="font-size:2rem;line-height:1.12;">${line.slice(3)}</h2>`;
        }

        line = line.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-text-dark font-semibold">$1</strong>');
        line = line.replace(/\*([^*]+)\*/g, '<em>$1</em>');

        if (line.startsWith('- ')) {
          return `<li class="text-text-muted" style="margin-left:1.1rem;line-height:1.9;margin-bottom:0.5rem;">${line.slice(2)}</li>`;
        }

        if (line.startsWith('| ') && line.includes('---|')) return '';
        if (line.startsWith('| ')) {
          const cells = line.split('|').filter((c) => c.trim());
          const isHeader = lines[i + 1]?.includes('---|');
          const tag = isHeader ? 'th' : 'td';
          const cls = isHeader
            ? 'text-primary'
            : 'text-text-muted';
          const styles = isHeader
            ? 'padding:14px 16px;text-align:left;font-weight:700;background:var(--color-bg-light);font-size:0.92rem;'
            : 'padding:14px 16px;border-top:1px solid rgba(229,231,235,0.9);font-size:0.92rem;line-height:1.75;';
          return `<tr>${cells
            .map((c) => `<${tag} class="${cls}" style="${styles}">${c.trim()}</${tag}>`)
            .join('')}</tr>`;
        }

        if (line.startsWith('---')) return '<hr style="margin:2.25rem 0;border:none;border-top:1px solid rgba(229,231,235,0.9);" />';
        if (line.trim() === '') return '<br />';
        if (line.trim()) {
          return `<p class="text-text-muted" style="line-height:1.95;margin-bottom:1rem;font-size:1rem;">${line}</p>`;
        }
        return '';
      })
      .join('\n');

    return html.replace(/(<tr>[\s\S]*?<\/tr>[\s\n]*)+/g, (match) => {
      return `<div style="overflow-x:auto;margin:1.75rem 0;"><table style="width:100%;border:1px solid rgba(229,231,235,0.9);border-radius:18px;overflow:hidden;border-collapse:separate;border-spacing:0;background:#fff;">${match}</table></div>`;
    });
  };

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="bg-bg-light min-h-screen">
      <section
        className="relative overflow-hidden bg-primary grain-overlay"
        style={{ marginTop: '-96px', padding: '142px 0 100px' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-secondary/12 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-8%] h-72 w-72 rounded-full bg-white/6 blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div style={{ maxWidth: '980px', margin: '0 auto' }}>
            <Link
              to="/blog"
              className="no-underline"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'rgba(255,255,255,0.72)',
                fontSize: '0.92rem',
                marginBottom: '24px',
              }}
            >
              <ArrowLeft size={16} />
              Back to Blog
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '18px' }}>
              <CategoryBadge category={post.category} />
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.84rem' }}>
                <Clock size={13} />
                {post.readTime}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.84rem' }}>
                <Calendar size={13} />
                {post.date}
              </span>
            </div>

            <h1 className="font-heading text-white" style={{ fontSize: 'clamp(2.8rem, 5.2vw, 4.9rem)', lineHeight: 1.04, marginBottom: '18px' }}>
              {post.title}
            </h1>
            <p className="text-white/72" style={{ maxWidth: '820px', fontSize: '1.08rem', lineHeight: 1.9, marginBottom: '28px' }}>
              {post.excerpt}
            </p>

            <div
              className="blog-post-hero-meta"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) auto',
                gap: '18px',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '16px 18px',
                  borderRadius: '24px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '18px',
                    background: 'var(--color-secondary)',
                    color: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '0.95rem',
                  }}
                >
                  DS
                </div>
                <div>
                  <div className="text-white" style={{ fontSize: '0.96rem', fontWeight: 700 }}>
                    Dhara Shah
                  </div>
                  <div className="text-white/60" style={{ fontSize: '0.84rem', marginTop: '4px' }}>
                    German Language Trainer and Germany Guidance Mentor
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a href="#article-content" className="btn-gold">
                  Start Reading
                </a>
                <a href="#related-articles" className="btn-outline">
                  Related Reads
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-custom" style={{ marginTop: '-44px', position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', borderRadius: '30px', overflow: 'hidden', boxShadow: '0 24px 60px rgba(10,25,49,0.12)' }}>
          <img src={post.image} alt={post.title} className="w-full object-cover" style={{ height: 'min(420px, 56vw)' }} loading="lazy" />
        </div>
      </div>

      <section id="article-content" className="bg-white" style={{ padding: '64px 0 88px' }}>
        <div className="container-custom">
          <div
            className="blog-post-layout"
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 320px',
              gap: '32px',
              alignItems: 'start',
            }}
          >
            <article
              className="prose-custom"
              style={{
                background: '#fff',
                border: '1px solid rgba(229,231,235,0.9)',
                borderRadius: '30px',
                padding: '36px',
                boxShadow: '0 18px 50px rgba(10,25,49,0.05)',
              }}
              dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
            />

            <aside className="blog-post-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '22px', position: 'sticky', top: '112px' }}>
              <div
                style={{
                  background: 'var(--color-primary)',
                  color: '#fff',
                  borderRadius: '30px',
                  padding: '28px',
                  boxShadow: '0 24px 60px rgba(10,25,49,0.14)',
                }}
              >
                <div className="german-accent" style={{ fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
                  Ready to Start?
                </div>
                <h3 className="font-heading text-white" style={{ fontSize: '1.9rem', lineHeight: 1.12, marginBottom: '12px' }}>
                  Turn reading into action
                </h3>
                <p className="text-white/72" style={{ fontSize: '0.95rem', lineHeight: 1.85, marginBottom: '20px' }}>
                  Learn German with structured guidance, practical exam support, and a clearer route toward Germany.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '22px' }}>
                  {[
                    'Learn from an experienced trainer',
                    'Get help with exams and pathways',
                    'Take the next step with clarity',
                  ].map((item) => (
                    <div
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '12px 14px',
                        borderRadius: '18px',
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        fontSize: '0.9rem',
                      }}
                    >
                      <CheckCircle size={16} className="text-secondary shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Link to="/contact" className="btn-gold w-full justify-center">
                    Get Started
                  </Link>
                  <a
                    href="https://wa.me/919998973263"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline w-full justify-center"
                  >
                    <MessageCircle size={18} /> WhatsApp Us
                  </a>
                </div>
              </div>

              {relatedPosts.length > 0 && (
                <div
                  id="related-articles"
                  style={{
                    background: '#fff',
                    border: '1px solid rgba(229,231,235,0.9)',
                    borderRadius: '28px',
                    padding: '24px',
                    boxShadow: '0 18px 50px rgba(10,25,49,0.06)',
                  }}
                >
                  <div className="german-accent" style={{ fontSize: '0.76rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>
                    Related Reads
                  </div>
                  <h3 className="font-heading text-primary" style={{ fontSize: '1.5rem', lineHeight: 1.15, marginBottom: '16px' }}>
                    Continue reading
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {relatedPosts.map((relatedPost) => (
                      <Link key={relatedPost.id} to={`/blog/${relatedPost.id}`} className="no-underline group" style={{ display: 'block' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '88px 1fr', gap: '12px', alignItems: 'start' }}>
                          <img
                            src={relatedPost.image}
                            alt=""
                            loading="lazy"
                            className="object-cover rounded-xl"
                            style={{ width: '88px', height: '74px' }}
                          />
                          <div>
                            <div className="text-primary group-hover:text-secondary transition-colors" style={{ fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.45, marginBottom: '4px' }}>
                              {relatedPost.title}
                            </div>
                            <div className="text-text-muted" style={{ fontSize: '0.8rem', marginBottom: '6px' }}>
                              {relatedPost.readTime}
                            </div>
                            <div className="text-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem', fontWeight: 700 }}>
                              Read Next <ArrowRight size={14} />
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div
                style={{
                  background: 'var(--color-bg-light)',
                  border: '1px solid rgba(229,231,235,0.9)',
                  borderRadius: '24px',
                  padding: '20px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <BookOpen size={18} className="text-secondary" />
                  <span className="text-primary" style={{ fontSize: '0.9rem', fontWeight: 700 }}>
                    Reading Snapshot
                  </span>
                </div>
                <div className="text-text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.8 }}>
                  Category: {post.category}
                  <br />
                  Read time: {post.readTime}
                  <br />
                  Published: {post.date}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
