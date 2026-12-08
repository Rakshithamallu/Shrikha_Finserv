import React, { useState } from 'react';
import {
  BookOpen,
  Clock,
  ArrowRight,
  CheckCircle,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Compass
} from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogPosts';

const CATEGORY_ICONS = {
  Loans: Landmark,
  Insurance: ShieldCheck,
  Investments: TrendingUp,
  'Financial Guidance': Compass
};

export default function Blog({ onOpenArticle, onEnquireClick }) {
  const [activeCategory, setActiveCategory] = useState('All Guides');

  const filteredPosts = BLOG_POSTS.filter((post) => {
    if (activeCategory === 'All Guides') return true;
    return post.category === activeCategory;
  });

  const handleOpenPost = (postId) => {
    if (onOpenArticle) {
      onOpenArticle(postId);
    }
  };

  const handleSpeakWithAdvisor = () => {
    if (onEnquireClick) {
      onEnquireClick('Personal Loan');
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

                <h3 className="blog-card-title">
                  <button
                    type="button"
                    className="blog-card-title-btn"
                    onClick={() => handleOpenPost(post.id)}
                  >
                    {post.title}
                  </button>
                </h3>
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
                    onClick={() => handleOpenPost(post.id)}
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
            onClick={handleSpeakWithAdvisor}
          >
            <span>Speak With an Advisor</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
