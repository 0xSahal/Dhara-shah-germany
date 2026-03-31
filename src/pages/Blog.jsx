import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Tag } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';
import { blogPosts } from '../data/blogs';

const categoryColors = {
  Career: 'bg-blue-50 text-blue-600',
  Germany: 'bg-emerald-50 text-emerald-600',
  Learning: 'bg-purple-50 text-purple-600',
  'Exam Tips': 'bg-amber-50 text-amber-600',
};

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog | German Learning Tips & Germany Guides | Dhara Shah';
  }, []);

  const heroRef = useScrollReveal();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary grain-overlay overflow-hidden">
        <div ref={heroRef} className="reveal container-custom section-padding !py-24 relative z-10 text-center">
          <span className="german-accent text-sm tracking-widest uppercase text-secondary">Unser Blog</span>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            German Learning Tips & Germany Guides
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Expert insights on learning German, moving to Germany, exam preparation, and more.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          {/* Featured Post */}
          {blogPosts.length > 0 && (() => {
            const featured = blogPosts[0];
            const featRef = useScrollReveal();
            return (
              <div ref={featRef} className="reveal mb-12">
                <Link to={`/blog/${featured.id}`} className="no-underline group">
                  <div className="card !p-0 overflow-hidden grid lg:grid-cols-2">
                    <div className="h-64 lg:h-auto overflow-hidden">
                      <img
                        src={featured.image}
                        alt={featured.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-8 lg:p-10 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColors[featured.category] || 'bg-gray-100 text-gray-600'}`}>
                          {featured.category}
                        </span>
                        <span className="text-text-muted text-xs flex items-center gap-1">
                          <Clock size={12} /> {featured.readTime}
                        </span>
                      </div>
                      <h2 className="font-heading text-2xl lg:text-3xl font-bold text-primary group-hover:text-secondary transition-colors mb-3">
                        {featured.title}
                      </h2>
                      <p className="text-text-muted text-sm leading-relaxed mb-4">{featured.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-text-muted text-xs">{featured.date}</span>
                        <span className="inline-flex items-center gap-1.5 text-secondary font-semibold text-sm group-hover:gap-3 transition-all">
                          Read Article <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })()}

          {/* Other Posts */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {blogPosts.slice(1).map((post) => {
              const postRef = useScrollReveal();
              return (
                <Link key={post.id} to={`/blog/${post.id}`} className="no-underline group" ref={postRef}>
                  <div className="reveal card !p-0 overflow-hidden h-full flex flex-col">
                    <div className="h-48 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColors[post.category] || 'bg-gray-100 text-gray-600'}`}>
                          {post.category}
                        </span>
                        <span className="text-text-muted text-xs flex items-center gap-1">
                          <Clock size={12} /> {post.readTime}
                        </span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-primary group-hover:text-secondary transition-colors mb-2">
                        {post.title}
                      </h3>
                      <p className="text-text-muted text-sm leading-relaxed flex-1 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-text-muted text-xs">{post.date}</span>
                        <span className="inline-flex items-center gap-1 text-secondary font-semibold text-sm group-hover:gap-2 transition-all">
                          Read <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
