import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Clock, Tag, Share2 } from 'lucide-react';
import { blogPosts } from '../data/blogs';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.id === slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Learn German With Dhara Shah Blog`;
    }
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  // Simple markdown-to-HTML converter for blog content
  const renderContent = (content) => {
    const lines = content.trim().split('\n');
    const html = lines.map((line, i) => {
      // Headers
      if (line.startsWith('### ')) return `<h3 class="font-heading text-xl font-bold text-primary mt-8 mb-3">${line.slice(4)}</h3>`;
      if (line.startsWith('## ')) return `<h2 class="font-heading text-2xl font-bold text-primary mt-10 mb-4">${line.slice(3)}</h2>`;
      
      // Bold text
      line = line.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-text-dark font-semibold">$1</strong>');
      // Italic
      line = line.replace(/\*([^*]+)\*/g, '<em>$1</em>');
      
      // List items
      if (line.startsWith('- ')) return `<li class="ml-4 text-text-muted leading-relaxed">${line.slice(2)}</li>`;
      
      // Table headers
      if (line.startsWith('| ') && line.includes('---|')) return '';
      if (line.startsWith('| ')) {
        const cells = line.split('|').filter(c => c.trim());
        const isHeader = lines[i + 1]?.includes('---|');
        const tag = isHeader ? 'th' : 'td';
        const cls = isHeader
          ? 'px-4 py-2 text-left font-semibold text-primary bg-bg-light'
          : 'px-4 py-2 text-text-muted text-sm border-t border-border';
        return `<tr>${cells.map(c => `<${tag} class="${cls}">${c.trim()}</${tag}>`).join('')}</tr>`;
      }

      // Horizontal rule
      if (line.startsWith('---')) return '<hr class="my-8 border-t border-border" />';

      // Empty line
      if (line.trim() === '') return '<br />';

      // Paragraph
      if (line.trim()) return `<p class="text-text-muted leading-relaxed mb-4">${line}</p>`;
      return '';
    }).join('\n');

    // Wrap table rows
    return html.replace(/(<tr>[\s\S]*?<\/tr>[\s\n]*)+/g, (match) => {
      return `<table class="w-full border border-border rounded-xl overflow-hidden my-6">${match}</table>`;
    });
  };

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      {/* Header */}
      <section className="bg-primary grain-overlay relative overflow-hidden">
        <div className="container-custom section-padding !py-20 relative z-10">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-white/60 text-sm mb-6 hover:text-white transition-colors no-underline">
            <ArrowLeft size={16} /> Back to Blog
          </Link>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-secondary/20 text-secondary text-xs font-medium px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-white/50 text-xs flex items-center gap-1">
                <Clock size={12} /> {post.readTime}
              </span>
              <span className="text-white/50 text-xs">{post.date}</span>
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-white leading-tight">
              {post.title}
            </h1>
            <p className="text-white/60 text-lg mt-4">{post.excerpt}</p>

            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-heading font-bold text-sm">
                  DS
                </div>
                <div>
                  <div className="text-white text-sm font-medium">Dhara Shah</div>
                  <div className="text-white/50 text-xs">German Language Trainer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <div className="container-custom -mt-2">
        <div className="rounded-2xl overflow-hidden shadow-xl max-w-4xl">
          <img src={post.image} alt={post.title} className="w-full h-64 md:h-80 object-cover" loading="lazy" />
        </div>
      </div>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            <article
              className="lg:col-span-2 prose-custom"
              dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
            />

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* CTA Card */}
              <div className="card !bg-primary text-white sticky top-24">
                <h3 className="font-heading text-lg font-bold mb-3">Ready to Start Learning?</h3>
                <p className="text-white/60 text-sm mb-5">
                  Join Dhara Ma'am's German classes and take the first step toward Germany.
                </p>
                <Link to="/contact" className="btn-gold w-full justify-center text-sm mb-3">
                  Get Started
                </Link>
                <a
                  href="https://wa.me/919998973263"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full justify-center text-sm"
                >
                  WhatsApp Us
                </a>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div>
                  <h3 className="font-heading text-lg font-bold text-primary mb-4">Related Articles</h3>
                  <div className="space-y-4">
                    {relatedPosts.map((rp) => (
                      <Link key={rp.id} to={`/blog/${rp.id}`} className="group block no-underline">
                        <div className="flex gap-3">
                          <img src={rp.image} alt="" className="w-20 h-16 rounded-lg object-cover flex-shrink-0" loading="lazy" />
                          <div>
                            <h4 className="text-sm font-semibold text-primary group-hover:text-secondary transition-colors line-clamp-2">
                              {rp.title}
                            </h4>
                            <span className="text-text-muted text-xs">{rp.readTime}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
