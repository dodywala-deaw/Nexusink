import React from 'react';

interface ArtistSigilProps {
  variant: 'cyber' | 'botanical' | 'chrome';
  className?: string;
}

/**
 * Custom monoline geometric tattoo flash sigil for each resident artist.
 */
export const ArtistSigil: React.FC<ArtistSigilProps> = ({ variant, className = 'w-full h-full' }) => {
  if (variant === 'cyber') {
    return (
      <svg viewBox="0 0 160 120" fill="none" aria-hidden="true" className={className}>
        <path
          d="M80 10L98 52L144 60L98 68L80 110L62 68L16 60L62 52L80 10Z"
          stroke="#D4FF00"
          strokeWidth="1.4"
        />
        <path
          d="M80 26L114 60L80 94L46 60L80 26Z"
          stroke="#F4F4F6"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <path d="M18 22L54 50M142 22L106 50M18 98L54 70M142 98L106 70" stroke="#FF5C1A" strokeWidth="1.2" />
        <circle cx="80" cy="60" r="6" fill="#D4FF00" />
        <circle cx="80" cy="60" r="19" stroke="#F4F4F6" strokeOpacity="0.25" strokeDasharray="3 4" />
      </svg>
    );
  }

  if (variant === 'botanical') {
    return (
      <svg viewBox="0 0 160 120" fill="none" aria-hidden="true" className={className}>
        <circle cx="80" cy="60" r="42" stroke="#F4F4F6" strokeOpacity="0.2" strokeWidth="1" />
        <circle cx="80" cy="60" r="28" stroke="#F4F4F6" strokeOpacity="0.45" strokeWidth="1" />
        <path
          d="M80 14C92 34 92 48 80 60C68 48 68 34 80 14Z"
          stroke="#FF5C1A"
          strokeWidth="1.4"
        />
        <path
          d="M80 106C92 86 92 72 80 60C68 72 68 86 80 106Z"
          stroke="#FF5C1A"
          strokeWidth="1.4"
        />
        <path
          d="M34 60C54 48 68 48 80 60C68 72 54 72 34 60Z"
          stroke="#D4FF00"
          strokeWidth="1.2"
        />
        <path
          d="M126 60C106 48 92 48 80 60C92 72 106 72 126 60Z"
          stroke="#D4FF00"
          strokeWidth="1.2"
        />
        <circle cx="80" cy="60" r="4" fill="#F4F4F6" />
        <circle cx="80" cy="8" r="2" fill="#D4FF00" />
        <circle cx="80" cy="112" r="2" fill="#D4FF00" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 160 120" fill="none" aria-hidden="true" className={className}>
      <path
        d="M22 60C42 22 66 22 80 60C94 98 118 98 138 60"
        stroke="#F4F4F6"
        strokeWidth="1.6"
      />
      <path
        d="M22 60C42 98 66 98 80 60C94 22 118 22 138 60"
        stroke="#38BDF8"
        strokeWidth="1.4"
      />
      <ellipse cx="80" cy="60" rx="54" ry="18" stroke="#F4F4F6" strokeOpacity="0.24" strokeWidth="1" />
      <circle cx="51" cy="60" r="3" fill="#FF5C1A" />
      <circle cx="109" cy="60" r="3" fill="#D4FF00" />
      <circle cx="80" cy="60" r="9" stroke="#F4F4F6" strokeOpacity="0.7" strokeWidth="1.2" />
    </svg>
  );
};
