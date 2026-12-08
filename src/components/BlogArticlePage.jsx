import React, { useState, useEffect } from 'react';
import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import Footer from './Footer';
import LegalModal from './LegalModal';
import { BLOG_POSTS } from '../data/blogPosts';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle,
  Clock,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Compass,
  ShieldAlert,
  Phone,
  MessageCircle,
  UserCheck
} from 'lucide-react';

const CATEGORY_ICONS = {
  Loans: Landmark,
  Insurance: ShieldCheck,
  Investments: TrendingUp,
  'Financial Guidance': Compass
};

export default function BlogArticlePage({
  post,
  onNavigateHome,
  onSelectArticle,
  onEnquireFromArticle
}) {
  const [legalModalState, setLegalModalState] = useState({ isOpen: false, type: 'privacy' });
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 350);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post.id]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const CategoryIcon = CATEGORY_ICONS[post.category] || BookOpen;
  const relatedPosts = BLOG_POSTS.filter((item) => item.id !== post.id);

  return (
    <div className="blog-article-page-wrapper">
      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Sticky Navigation Header */}
      <Navbar
        activeSection="blog"
        onNavigateSection={(sectionId) => onNavigateHome(sectionId)}
        onEnquireClick={() => onEnquireFromArticle(post.relatedService)}
      />

      <main id="blog-article-main">
        {/* Full-Width Article Hero Header */}
        <section className="blog-article-hero" aria-label="Article Header">
          <div className="container">
            <div className="blog-article-breadcrumb">
              <button
                type="button"
                className="blog-back-link"
                onClick={() => onNavigateHome('blog')}
              >
                <ArrowLeft size={16} />
                <span>Back to All Guides</span>
              </button>
            </div>

            <div className="blog-article-hero-content">
              <div className="blog-article-meta-pills">
                <span className="blog-article-hero-badge">
                  <CategoryIcon size={14} />
                  <span>{post.badge}</span>
                </span>
                <span className="blog-article-hero-meta-item">
                  <Clock size={14} />
                  <span>{post.readTime}</span>
                </span>
                <span className="blog-article-hero-meta-item">
                  <UserCheck size={14} />
                  <span>{post.author}</span>
                </span>
              </div>

              <h1 className="blog-article-hero-title">{post.title}</h1>
              <p className="blog-article-hero-subtitle">{post.subtitle}</p>
            </div>
          </div>
        </section>

        {/* Full-Page Article Body & Sidebar */}
        <section className="section blog-article-body-section" aria-label="Article Content">
          <div className="container">
            <div className="blog-article-layout">
              {/* Primary Reading Column */}
              <article className="blog-article-content-card">
                {post.sections.map((sec, sIdx) => (
                  <section key={sIdx} className="blog-article-section blog-page-section">
                    <h2>{sec.heading}</h2>
                    {sec.paragraphs &&
                      sec.paragraphs.map((para, pIdx) => <p key={pIdx}>{para}</p>)}

                    {sec.listTitle && <h3 className="blog-sublist-title">{sec.listTitle}</h3>}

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
                            <CheckCircle size={17} className="blog-bullet-icon" />
                            <div>
                              <strong>{item.label}:</strong> {item.detail}
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                {post.importantNote && (
                  <div className="blog-important-notice" role="note">
                    <ShieldAlert size={20} className="notice-icon" />
                    <div>
                      <strong>Important Information:</strong> {post.importantNote}
                    </div>
                  </div>
                )}

                <div className="blog-article-bottom-bar">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onNavigateHome('blog')}
                  >
                    <ArrowLeft size={15} />
                    <span>All Financial Guides</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-gold btn-sm"
                    onClick={() => onEnquireFromArticle(post.relatedService)}
                  >
                    <span>Enquire About {post.category}</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>

              {/* Editorial Sidebar */}
              <aside className="blog-article-sidebar" aria-label="Article Summary and Related Guides">
                {/* Key Takeaways Box */}
                <div className="blog-sidebar-card">
                  <h3 className="blog-sidebar-heading">Key Takeaways</h3>
                  <ul className="blog-sidebar-takeaways">
                    {post.keyTakeaways.map((point, idx) => (
                      <li key={idx}>
                        <CheckCircle size={15} className="takeaway-icon" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Advisory CTA Card */}
                <div className="blog-sidebar-card blog-sidebar-cta">
                  <span className="blog-sidebar-tag">Zero Consultancy Fees</span>
                  <h3 className="blog-sidebar-heading">Need Clear Guidance?</h3>
                  <p>
                    Speak directly with our Saraswathipuram, Mysore team for transparent assistance across loans, insurance, and goal-based planning.
                  </p>
                  <div className="blog-sidebar-actions">
                    <button
                      type="button"
                      className="btn btn-gold btn-sm btn-full"
                      onClick={() => onEnquireFromArticle(post.relatedService)}
                    >
                      <span>Enquire About {post.category}</span>
                      <ArrowRight size={15} />
                    </button>
                    <a href="tel:8792953082" className="btn btn-outline-light btn-sm btn-full">
                      <Phone size={15} />
                      <span>Call 8792953082</span>
                    </a>
                  </div>
                </div>

                {/* More Financial Guides */}
                <div className="blog-sidebar-card">
                  <h3 className="blog-sidebar-heading">More Financial Guides</h3>
                  <div className="blog-related-list">
                    {relatedPosts.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="blog-related-item"
                        onClick={() => onSelectArticle(item.id)}
                      >
                        <span className="blog-related-badge">{item.badge}</span>
                        <strong>{item.title}</strong>
                        <span className="blog-related-link">
                          Read guide <ArrowRight size={13} />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer
        onOpenLegal={(type) => setLegalModalState({ isOpen: true, type })}
        onNavigateSection={(sectionId) => onNavigateHome(sectionId)}
        onSelectService={(serviceName) => onEnquireFromArticle(serviceName)}
      />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/918792953082?text=Hello%20Shrikha%20Finserv,%20I%20would%20like%20to%20enquire%20about%20your%20financial%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat with Shrikha Finserv on WhatsApp"
        title="Chat on WhatsApp (8792953082)"
      >
        <MessageCircle size={20} />
        <span>WhatsApp</span>
      </a>

      {/* Back to Top Button */}
      <button
        type="button"
        className={`back-to-top ${showBackToTop ? 'show' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll back to top"
      >
        <ArrowUp size={20} />
      </button>

      {/* Legal & Privacy Modal */}
      <LegalModal
        isOpen={legalModalState.isOpen}
        type={legalModalState.type}
        onClose={() => setLegalModalState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
