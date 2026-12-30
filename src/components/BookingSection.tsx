import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  buildFacebookDmUrl,
  buildInstagramDmUrl,
  buildWhatsAppUrl,
} from '../config/studio';
import { ARTISTS, LANGUAGES, LangCode, StyleCategory } from '../data/studioData';
import { TranslationPack } from '../data/translations';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

interface BookingSectionProps {
  t: TranslationPack;
  lang: LangCode;
  selectedStyle: Exclude<StyleCategory, 'all'>;
  selectedArtist: string;
  onStyleChange: (style: Exclude<StyleCategory, 'all'>) => void;
  onArtistChange: (artistId: string) => void;
}

const STYLE_OPTIONS: Exclude<StyleCategory, 'all'>[] = [
  'cyber',
  'botanical',
  'realism',
  'ornamental',
  'color',
];

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  } catch {
    return false;
  }
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  t,
  lang,
  selectedStyle,
  selectedArtist,
  onStyleChange,
  onArtistChange,
}) => {
  const [name, setName] = useState('');
  const [placement, setPlacement] = useState('');
  const [sizeIdx, setSizeIdx] = useState(1);
  const [preferredDate, setPreferredDate] = useState('');
  const [idea, setIdea] = useState('');
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null,
  );

  const artistLabel = useMemo(() => {
    if (selectedArtist === 'any') return t.booking.form.anyArtist;
    return ARTISTS.find((a) => a.id === selectedArtist)?.name ?? t.booking.form.anyArtist;
  }, [selectedArtist, t.booking.form.anyArtist]);

  const langNative = useMemo(
    () => LANGUAGES.find((l) => l.code === lang)?.native ?? 'English',
    [lang],
  );

  const formattedMessage = useMemo(() => {
    const f = t.booking.form.templateFields;
    const sizeText = t.booking.form.sizes[sizeIdx] ?? t.booking.form.sizes[0];
    const lines = [
      t.booking.form.templateIntro,
      `• ${f.name}: ${name.trim() || '—'}`,
      `• ${f.style}: ${t.gallery.filters[selectedStyle]}`,
      `• ${f.artist}: ${artistLabel}`,
      `• ${f.placement}: ${placement.trim() || '—'}`,
      `• ${f.size}: ${sizeText}`,
      `• ${f.date}: ${preferredDate || 'Flexible'}`,
      `• ${f.language}: ${langNative}`,
      `• ${f.idea}: ${idea.trim() || '—'}`,
    ];
    return lines.join('\n');
  }, [t, name, selectedStyle, artistLabel, placement, sizeIdx, preferredDate, langNative, idea]);

  const whatsappHref = useMemo(() => buildWhatsAppUrl(formattedMessage), [formattedMessage]);
  const instagramHref = useMemo(() => buildInstagramDmUrl(), []);
  const facebookHref = useMemo(() => buildFacebookDmUrl(), []);

  const handleCopy = async () => {
    const ok = await copyTextSafe(formattedMessage);
    if (ok) {
      setCopied(true);
      setFeedback({ type: 'success', text: t.booking.form.copiedToast });
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleChannelClick = async (
    e: React.MouseEvent<HTMLAnchorElement>,
    channel: 'whatsapp' | 'instagram' | 'facebook',
  ) => {
    if (!name.trim() || !idea.trim()) {
      e.preventDefault();
      setFeedback({ type: 'error', text: t.booking.form.validationError });
      return;
    }
    setFeedback(null);
    if (channel !== 'whatsapp') {
      await copyTextSafe(formattedMessage);
      setCopied(true);
      setFeedback({ type: 'success', text: t.booking.form.copiedToast });
      window.setTimeout(() => setCopied(false), 2800);
    }
  };

  return (
    <section
      id="booking"
      className="border-y border-[#262632] bg-[#0D0D12] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: Editorial intro & 3-step booking flow */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#D4FF00]">
              {t.booking.eyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-tight text-[#F4F4F6] [text-wrap:balance]">
              {t.booking.title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#A1A1AA]">
              {t.booking.subtitle}
            </p>

            <ol className="mt-10 divide-y divide-[#262632] border-y border-[#262632]">
              {t.booking.steps.map((step) => (
                <li key={step.title} className="py-5">
                  <h3 className="text-sm font-semibold text-[#F4F4F6]">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">{step.detail}</p>
                </li>
              ))}
            </ol>

            {/* Live formatted brief preview */}
            <div className="mt-8 rounded-xl border border-[#262632] bg-[#121218] p-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#A1A1AA]">
                  {t.booking.form.previewTitle}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#262632] bg-[#191922] px-3 text-xs font-medium text-[#F4F4F6] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4FF00]" aria-hidden="true" />
                      {t.booking.form.copiedButton}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.booking.form.copyButton}
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#D4D4D8]">
                {formattedMessage}
              </pre>
            </div>
          </div>

          {/* Right column: Booking form & 3 social DM dispatch actions */}
          <div className="rounded-2xl border border-[#262632] bg-[#121218] p-6 sm:p-8 lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  {t.booking.form.nameLabel} *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (feedback?.type === 'error') setFeedback(null);
                  }}
                  placeholder={t.booking.form.namePlaceholder}
                  autoComplete="name"
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-[#262632] bg-[#08080B] px-3.5 text-sm text-[#F4F4F6] placeholder:text-[#52525B] focus:border-[#D4FF00] focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
                />
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  {t.booking.form.dateLabel}
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-[#262632] bg-[#08080B] px-3.5 text-sm text-[#F4F4F6] [color-scheme:dark] focus:border-[#D4FF00] focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
                />
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="booking-style"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  {t.booking.form.styleLabel}
                </label>
                <select
                  id="booking-style"
                  value={selectedStyle}
                  onChange={(e) =>
                    onStyleChange(e.target.value as Exclude<StyleCategory, 'all'>)
                  }
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-[#262632] bg-[#08080B] px-3.5 text-sm text-[#F4F4F6] focus:border-[#D4FF00] focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
                >
                  {STYLE_OPTIONS.map((key) => (
                    <option key={key} value={key}>
                      {t.gallery.filters[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="booking-artist"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  {t.booking.form.artistLabel}
                </label>
                <select
                  id="booking-artist"
                  value={selectedArtist}
                  onChange={(e) => onArtistChange(e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-[#262632] bg-[#08080B] px-3.5 text-sm text-[#F4F4F6] focus:border-[#D4FF00] focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
                >
                  <option value="any">{t.booking.form.anyArtist}</option>
                  {ARTISTS.map((artist) => (
                    <option key={artist.id} value={artist.id}>
                      {artist.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-placement"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  {t.booking.form.placementLabel}
                </label>
                <input
                  id="booking-placement"
                  type="text"
                  value={placement}
                  onChange={(e) => setPlacement(e.target.value)}
                  placeholder={t.booking.form.placementPlaceholder}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-[#262632] bg-[#08080B] px-3.5 text-sm text-[#F4F4F6] placeholder:text-[#52525B] focus:border-[#D4FF00] focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
                />
              </div>

              <div className="sm:col-span-2">
                <span className="block text-xs font-medium text-[#D4D4D8]">
                  {t.booking.form.sizeLabel}
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {t.booking.form.sizes.map((label, idx) => {
                    const active = idx === sizeIdx;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setSizeIdx(idx)}
                        aria-pressed={active}
                        className={`min-h-[42px] rounded-lg border px-2.5 py-2 text-xs font-medium leading-tight transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] ${
                          active
                            ? 'border-[#D4FF00] bg-[#D4FF00] text-[#08080B]'
                            : 'border-[#262632] bg-[#08080B] text-[#A1A1AA] hover:border-[#3F3F52] hover:text-[#F4F4F6]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-idea"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  {t.booking.form.ideaLabel} *
                </label>
                <textarea
                  id="booking-idea"
                  rows={4}
                  value={idea}
                  onChange={(e) => {
                    setIdea(e.target.value);
                    if (feedback?.type === 'error') setFeedback(null);
                  }}
                  placeholder={t.booking.form.ideaPlaceholder}
                  className="mt-2 w-full resize-y rounded-lg border border-[#262632] bg-[#08080B] px-3.5 py-3 text-sm leading-relaxed text-[#F4F4F6] placeholder:text-[#52525B] focus:border-[#D4FF00] focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
                />
              </div>
            </div>

            {feedback && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-4 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                  feedback.type === 'error'
                    ? 'border-[#FF5C1A]/50 bg-[#FF5C1A]/10 text-[#FFB394]'
                    : 'border-[#D4FF00]/40 bg-[#D4FF00]/10 text-[#E8FF75]'
                }`}
              >
                {feedback.text}
              </p>
            )}

            {/* Direct DM action buttons */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleChannelClick(e, 'whatsapp')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#D4FF00] px-4 py-3 text-sm font-semibold text-[#08080B] transition-colors duration-150 hover:bg-[#E1FF47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{t.booking.form.sendWhatsApp}</span>
              </a>

              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleChannelClick(e, 'instagram')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#262632] bg-[#191922] px-4 py-3 text-sm font-semibold text-[#F4F4F6] transition-colors duration-150 hover:border-[#FF5C1A] hover:text-[#FF5C1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span>{t.booking.form.sendInstagram}</span>
              </a>

              <a
                href={facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleChannelClick(e, 'facebook')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#262632] bg-[#191922] px-4 py-3 text-sm font-semibold text-[#F4F4F6] transition-colors duration-150 hover:border-[#60A5FA] hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              >
                <FacebookIcon className="h-4 w-4 shrink-0" />
                <span>{t.booking.form.sendFacebook}</span>
              </a>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#71717A]">
              {t.booking.form.dmNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
