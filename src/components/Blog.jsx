import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  Clock,
  ArrowRight,
  CheckCircle,
  ShieldAlert,
  X,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Compass,
  Phone
} from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogPosts';

const CATEGORY_ICONS = {
  Loans: Landmark,
  Insurance: ShieldCheck,
  Investments: TrendingUp,
  'Financial Guidance': Compass
};

export default function Blog({ onEnquireClick }) {
  const [activeCategory, setActiveCategory] = useState('All Guides');
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts = BLOG_POSTS.filter((post) => {
    if (activeCategory === 'All Guides') return true;
    return post.category === activeCategory;
  });

  // Lock body scroll and listen for Escape key when article modal is open
  useEffect(() => {
    if (!selectedPost) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedPost(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPost]);

  const handleDiscussOption = (serviceName) => {
    setSelectedPost(null);
    if (onEnquireClick) {
      onEnquireClick(serviceName || 'Personal Loan');
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="blog" className="section blog-section" aria-label="Financial Insights and Guides">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag section-tag-gold">
            <BookOpen size={14} />
            <span>Knowledge Hub & Blog</span>
          </div>
          <h2 className="section-title">
            Clear Guidance for <span className="highlight-text">Informed Financial Decisions</span>
          </h2>
          <p className="section-desc">
            Practical guides across loans, insurance, and goal-based investment planning—designed to help individuals and families understand options clearly.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="service-filter-wrapper blog-filter-wrapper" role="tablist" aria-label="Filter financial blog guides">
          {BLOG_CATEGORIES.map((category) => {
            const count =
              category === 'All Guides'
                ? BLOG_POSTS.length
                : BLOG_POSTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-tab-btn ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
                <span className="tab-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Blog Grid */}
        <div className={`blog-grid ${filteredPosts.length === 1 ? 'blog-grid-single' : ''}`}>
          {filteredPosts.map((post, index) => {
            const CategoryIcon = CATEGORY_ICONS[post.category] || BookOpen;
            return (
              <article
                key={post.id}
                className="blog-card card-stagger-item"
                style={{ '--card-index': index }}
              >
                <div className="blog-card-top">
                  <span className="blog-category-badge">
                    <CategoryIcon size={14} />
                    <span>{post.badge}</span>
                  </span>
                  <span className="blog-read-time">
                    <Clock size={13} />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h3 className="blog-card-title">{post.title}</h3>
                <p className="blog-card-excerpt">{post.excerpt}</p>

                <ul className="blog-takeaways-list" aria-label="Key takeaways">
                  {post.keyTakeaways.map((point, idx) => (
                    <li key={idx}>
                      <CheckCircle size={14} className="takeaway-icon" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="blog-card-footer">
                  <span className="blog-meta-date">{post.publishedDate}</span>
                  <button
                    type="button"
                    className="blog-read-btn"
                    onClick={() => setSelectedPost(post)}
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Assurance Strip from Brochure */}
        <div className="blog-promise-banner">
          <div className="blog-promise-text">
            <strong>Zero Consultancy Fees • Quick Resolution Support</strong>
            <span>
              Your goals. Clear guidance. Visit our Saraswathipuram, Mysore office or call 8792953082 to discuss your options.
            </span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => handleDiscussOption('Personal Loan')}
          >
            <span>Speak With an Advisor</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedPost &&
        createPortal(
          <div
            className="modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedPost(null);
              }
            }}
          >
            <div className="modal-dialog blog-modal-dialog">
              <div className="modal-header blog-modal-header">
                <div className="blog-modal-header-info">
                  <span className="blog-category-badge">{selectedPost.badge}</span>
                  <h3 id="blog-modal-title">{selectedPost.title}</h3>
                  <div className="blog-modal-meta">
                    <span>{selectedPost.author}</span>
                    <span>•</span>
                    <span>{selectedPost.readTime}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setSelectedPost(null)}
                  aria-label="Close article"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="modal-body blog-modal-body">
                <p className="blog-modal-subtitle">{selectedPost.subtitle}</p>

                {selectedPost.sections.map((sec, sIdx) => (
                  <div key={sIdx} className="blog-article-section">
                    <h4>{sec.heading}</h4>
                    {sec.paragraphs &&
                      sec.paragraphs.map((para, pIdx) => <p key={pIdx}>{para}</p>)}

                    {sec.listTitle && <h5 className="blog-sublist-title">{sec.listTitle}</h5>}

                    {sec.items && sec.listType === 'cards' && (
                      <div className="blog-detail-cards">
                        {sec.items.map((item, iIdx) => (
                          <div key={iIdx} className="blog-detail-card">
                            <strong>{item.label}</strong>
                            <p>{item.detail}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.items && sec.listType === 'steps' && (
                      <ol className="blog-steps-list">
                        {sec.items.map((item, iIdx) => (
                          <li key={iIdx} className="blog-step-item">
                            <span className="blog-step-num">{item.step}</span>
                            <div>
                              <strong>{item.label}</strong>
                              <p>{item.detail}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}

                    {sec.items && sec.listType === 'bullets' && (
                      <ul className="blog-bullets-list">
                        {sec.items.map((item, iIdx) => (
                          <li key={iIdx}>
                            <CheckCircle size={16} className="blog-bullet-icon" />
                            <div>
                              <strong>{item.label}:</strong> {item.detail}
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                {selectedPost.importantNote && (
                  <div className="blog-important-notice">
                    <ShieldAlert size={18} className="notice-icon" />
                    <div>
                      <strong>Important Information:</strong> {selectedPost.importantNote}
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-footer blog-modal-footer">
                <a href="tel:8792953082" className="btn btn-outline btn-sm">
                  <Phone size={15} />
                  <span>Call 8792953082</span>
                </a>
                <button
                  type="button"
                  className="btn btn-gold btn-sm"
                  onClick={() => handleDiscussOption(selectedPost.relatedService)}
                >
                  <span>Enquire About {selectedPost.category}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
