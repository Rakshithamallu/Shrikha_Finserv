import React from 'react';

export const SOCIAL_PROFILES = [
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/shrikhafinserv/',
    ariaLabel: 'Follow Shrikha Finserv on Instagram'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/shrikha-finserv-1a24a9419/',
    ariaLabel: 'Connect with Shrikha Finserv on LinkedIn'
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61591237862180',
    ariaLabel: 'Follow Shrikha Finserv on Facebook'
  }
];

function SocialIcon({ id, size = 18 }) {
  if (id === 'instagram') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  if (id === 'linkedin') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }

  // Facebook
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function SocialLinks({ variant = 'footer', showLabels = false, iconSize = 18 }) {
  return (
    <div className={`social-links-group social-links-${variant}`} aria-label="Social Media Links">
      {SOCIAL_PROFILES.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`social-link-btn social-btn-${item.id}`}
          aria-label={item.ariaLabel}
          title={item.name}
        >
          <SocialIcon id={item.id} size={iconSize} />
          {showLabels && <span className="social-link-label">{item.name}</span>}
        </a>
      ))}
    </div>
  );
}
