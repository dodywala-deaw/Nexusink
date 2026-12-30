import React from 'react';
import { Globe } from 'lucide-react';
import { LANGUAGES, LangCode } from '../data/studioData';

interface LanguageSwitcherProps {
  current: LangCode;
  onChange: (lang: LangCode) => void;
  ariaLabel: string;
  compact?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  current,
  onChange,
  ariaLabel,
  compact = false,
}) => {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-0.5 rounded-lg border border-[#262632] bg-[#121218] p-1"
    >
      {!compact && (
        <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
      )}
      {LANGUAGES.map((lang) => {
        const active = lang.code === current;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => onChange(lang.code)}
            aria-pressed={active}
            title={lang.native}
            className={`min-h-[32px] whitespace-nowrap shrink-0 rounded-md px-2.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] ${
              active
                ? 'bg-[#D4FF00] text-[#08080B]'
                : 'text-[#A1A1AA] hover:text-[#F4F4F6]'
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
};
