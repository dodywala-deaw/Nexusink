import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';
import { LangCode } from '../data/studioData';
import { TranslationPack } from '../data/translations';
import { LanguageSwitcher } from './LanguageSwitcher';
import { NexusLogo } from './NexusLogo';

interface NavbarProps {
  t: TranslationPack;
  lang: LangCode;
  onLangChange: (lang: LangCode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ t, lang, onLangChange }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#gallery', label: t.nav.gallery },
    { href: '#artists', label: t.nav.artists },
    { href: '#booking', label: t.nav.booking },
    { href: '#reviews', label: t.nav.reviews },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#262632]/80 bg-[#08080B]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
          aria-label={STUDIO_CONFIG.brandName}
        >
          <NexusLogo brandName={STUDIO_CONFIG.brandName} size="sm" />
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#A1A1AA] underline-offset-4 transition-colors duration-150 hover:text-[#F4F4F6] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            className="hidden min-h-[40px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#D4FF00] px-5 py-2 text-sm font-semibold text-[#08080B] transition-colors duration-150 hover:bg-[#E1FF47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080B] sm:inline-flex"
          >
            {t.nav.cta}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#262632] bg-[#121218] text-[#F4F4F6] transition-colors hover:border-[#3A3A4A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="border-t border-[#262632] bg-[#08080B] px-4 py-5 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#E4E4E7] transition-colors hover:bg-[#121218] hover:text-[#D4FF00]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-4 border-t border-[#262632] pt-4">
            <div className="overflow-x-auto pb-1">
              <LanguageSwitcher
                current={lang}
                onChange={(next) => {
                  onLangChange(next);
                  setMenuOpen(false);
                }}
                ariaLabel={t.footer.languageLabel}
              />
            </div>
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#D4FF00] px-5 py-2.5 text-sm font-semibold text-[#08080B]"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
