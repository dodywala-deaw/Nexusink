import React from 'react';

interface NexusLogoMarkProps {
  className?: string;
}

/**
 * Avant-garde brushstroke & pigment-plume geometric "N" monogram
 * echoing the acid chartreuse, vermilion, and cobalt hero artwork.
 */
export const NexusLogoMark: React.FC<NexusLogoMarkProps> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="nexus-stroke-left" x1="12" y1="8" x2="26" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F4F4F6" />
        <stop offset="100%" stopColor="#A1A1AA" />
      </linearGradient>
      <linearGradient id="nexus-diag" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF5C1A" />
        <stop offset="52%" stopColor="#D4FF00" />
        <stop offset="100%" stopColor="#2F7CF6" />
      </linearGradient>
      <linearGradient id="nexus-stroke-right" x1="40" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#B4B4C2" />
      </linearGradient>
    </defs>

    {/* Subtle dark matte obsidian tile */}
    <rect x="2" y="2" width="60" height="60" rx="14" fill="#0B0B10" stroke="#262632" strokeWidth="1.5" />

    {/* Sweeping vermilion & cobalt pigment flare behind the monogram */}
    <path
      d="M11 45C17 31 28 24 39 17C46 12.5 52 10 54 9C49 17 44 25 34 32C25 38 17 42 11 45Z"
      fill="#FF5C1A"
      fillOpacity="0.88"
    />
    <path
      d="M53 19C47 33 37 40 26 47C19 51.5 13 54 11 55C16 47 21 39 31 32C40 26 47 22 53 19Z"
      fill="#2F7CF6"
      fillOpacity="0.85"
    />

    {/* Sculptural brushed-ink "N" pillars */}
    <path
      d="M15 51V13L22.5 10V48L15 51Z"
      fill="url(#nexus-stroke-left)"
    />
    <path
      d="M41.5 54V16L49 13V51L41.5 54Z"
      fill="url(#nexus-stroke-right)"
    />

    {/* Slashing acid-to-cobalt kinetic diagonal connecting the pillars */}
    <path
      d="M15 13L23.5 11.5L49 48.5L40.5 52.5L15 13Z"
      fill="url(#nexus-diag)"
    />

    {/* Sharp black hairline highlight cut evoking dry-brush texture */}
    <path
      d="M21 17L43 48"
      stroke="#08080B"
      strokeOpacity="0.55"
      strokeWidth="1.5"
      strokeLinecap="round"
    />

    {/* Floating ink droplet sparks */}
    <circle cx="52" cy="11" r="2.2" fill="#D4FF00" />
    <circle cx="12" cy="53" r="1.8" fill="#FF5C1A" />
  </svg>
);

interface NexusLogoProps {
  brandName: string;
  size?: 'sm' | 'md';
}

export const NexusLogo: React.FC<NexusLogoProps> = ({ brandName, size = 'sm' }) => {
  const markSize = size === 'md' ? 'h-9 w-9' : 'h-8 w-8';
  const textSize = size === 'md' ? 'text-xl' : 'text-lg';
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <NexusLogoMark className={`${markSize} shrink-0`} />
      <span
        className={`font-display ${textSize} font-bold uppercase tracking-[0.06em] text-[#F4F4F6]`}
      >
        {brandName}
      </span>
    </span>
  );
};
