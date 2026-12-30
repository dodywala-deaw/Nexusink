/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Clock, MapPin, Star } from 'lucide-react';
import { ArtistSigil } from './components/ArtistSigil';
import { BookingSection } from './components/BookingSection';
import { ChatWidget } from './components/ChatWidget';
import { GallerySection } from './components/GallerySection';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { Navbar } from './components/Navbar';
import { NexusLogo } from './components/NexusLogo';
import { ReviewsSection } from './components/ReviewsSection';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './components/SocialIcons';
import {
  buildFacebookProfileUrl,
  buildInstagramProfileUrl,
  buildWhatsAppUrl,
  STUDIO_CONFIG,
} from './config/studio';
import {
  ARTISTS,
  HERO_IMAGE,
  LangCode,
  StyleCategory,
} from './data/studioData';
import { TRANSLATIONS } from './data/translations';

const VALID_LANGS: LangCode[] = ['en', 'id'];

function getInitialLang(): LangCode {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang') as LangCode | null;
  if (queryLang && VALID_LANGS.includes(queryLang)) return queryLang;

  const stored = window.localStorage.getItem('nexus_ink_lang') as LangCode | null;
  if (stored && VALID_LANGS.includes(stored)) return stored;

  const browser = window.navigator.language.slice(0, 2).toLowerCase() as LangCode;
  if (VALID_LANGS.includes(browser)) return browser;
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(getInitialLang);
  const [bookingStyle, setBookingStyle] =
    useState<Exclude<StyleCategory, 'all'>>('cyber');
  const [bookingArtist, setBookingArtist] = useState<string>('any');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    window.localStorage.setItem('nexus_ink_lang', lang);
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', t.meta.description);
    }
  }, [lang, t.meta.title, t.meta.description]);

  const jumpToBooking = (
    style: Exclude<StyleCategory, 'all'>,
    artistId: string,
  ) => {
    setBookingStyle(style);
    setBookingArtist(artistId);
    const el = document.getElementById('booking');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const tickerContent = [...t.ticker, ...t.ticker];

  return (
    <div id="top" className="min-h-screen bg-[#08080B] text-[#F4F4F6]">
      <Navbar t={t} lang={lang} onLangChange={setLang} />

      <main>
        {/* Full-bleed horizontal artsy Hero */}
        <section className="relative w-full overflow-hidden bg-[#08080B]">
          {/* Full-width edge-to-edge visual layer */}
          {!heroImgFailed ? (
            <img
              src={HERO_IMAGE}
              alt={t.hero.imageAlt}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[76%_top] sm:object-[80%_center] lg:object-center"
            />
          ) : (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#191922] via-[#08080B] to-[#121218]"
            />
          )}

          {/* Measured directional scrims keeping the left painted hands visible and headline crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080B]/78 via-[#08080B]/48 to-[#08080B]/10 md:from-[#08080B]/72 md:via-[#08080B]/35 md:to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080B] via-transparent to-[#08080B]/40"
          />

          <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-between px-4 pb-12 pt-8 sm:min-h-[600px] sm:px-6 lg:aspect-[16/9] lg:max-h-[760px] lg:min-h-[620px] lg:px-8 lg:pb-14 lg:pt-10">
            {/* Top hero utility strip: location + EN/ID language switcher */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-medium tracking-wide text-[#E4E4E7] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                {t.hero.eyebrow}
              </p>
              <div className="overflow-x-auto pb-0.5">
                <LanguageSwitcher
                  current={lang}
                  onChange={setLang}
                  ariaLabel={t.footer.languageLabel}
                />
              </div>
            </div>

            {/* Hero typography anchored cleanly on the left */}
            <div className="mt-16 max-w-2xl pb-6 lg:mt-20">
              <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-bold leading-[1.02] tracking-tight text-[#F4F4F6] drop-shadow-[0_2px_18px_rgba(8,8,11,0.9)] [text-wrap:balance]">
                {t.hero.headline}
              </h1>
              <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-[#F4F4F6]/90 drop-shadow-[0_2px_12px_rgba(8,8,11,0.95)] sm:text-lg">
                {t.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#booking"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#D4FF00] px-6 py-3 text-sm font-semibold text-[#08080B] transition-colors duration-150 hover:bg-[#E1FF47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080B]"
                >
                  {t.hero.primaryCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#gallery"
                  className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-lg border border-[#3F3F52] bg-[#08080B]/70 px-6 py-3 text-sm font-semibold text-[#F4F4F6] backdrop-blur-sm transition-colors duration-150 hover:border-[#D4FF00] hover:text-[#D4FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
                >
                  {t.hero.secondaryCta}
                </a>
              </div>

              {/* Direct social shortcuts */}
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#D4D4D8]">
                <a
                  href={buildWhatsAppUrl(t.booking.form.templateIntro)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[#D4FF00]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={buildInstagramProfileUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[#FF5C1A]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>@{STUDIO_CONFIG.instagramHandle}</span>
                </a>
                <a
                  href={buildFacebookProfileUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[#60A5FA]"
                >
                  <FacebookIcon className="h-3.5 w-3.5" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Full-width 4-column studio proof strip below the hero */}
        <section aria-label="Studio highlights" className="border-t border-[#262632] bg-[#08080B]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
            <div>
              <p className="font-display flex items-center gap-1.5 text-2xl font-bold tabular-nums text-[#F4F4F6]">
                <span>{STUDIO_CONFIG.ratingValue}</span>
                <Star className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]" aria-hidden="true" />
              </p>
              <p className="mt-1 text-xs text-[#9CA3AF]">{t.hero.metrics.ratingLabel}</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#F4F4F6]">
                {t.hero.metrics.hygieneValue}
              </p>
              <p className="mt-1 text-xs text-[#9CA3AF]">{t.hero.metrics.hygieneLabel}</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#F4F4F6]">
                {t.hero.metrics.languagesValue}
              </p>
              <p className="mt-1 text-xs text-[#9CA3AF]">{t.hero.metrics.languagesLabel}</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold tabular-nums text-[#F4F4F6]">
                10:00–21:00
              </p>
              <p className="mt-1 text-xs text-[#9CA3AF]">{t.hero.metrics.hoursLabel}</p>
            </div>
          </div>
        </section>

        {/* Subtle editorial marquee divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#262632] bg-[#0D0D12] py-3.5"
        >
          <div className="ticker-track items-center gap-8 text-xs font-medium tracking-wide text-[#A1A1AA]">
            {tickerContent.map((label, idx) => (
              <span key={`${label}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span className={idx % 3 === 0 ? 'text-[#D4FF00]' : ''}>{label}</span>
                <span className="text-[#3F3F52]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Gallery Section */}
        <GallerySection t={t} lang={lang} onBookStyle={jumpToBooking} />

        {/* Artists Section */}
        <section
          id="artists"
          className="border-t border-[#262632] bg-[#08080B] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#D4FF00]">
                {t.artists.eyebrow}
              </p>
              <h2 className="mt-2 text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-tight text-[#F4F4F6] [text-wrap:balance]">
                {t.artists.title}
              </h2>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#A1A1AA]">
                {t.artists.subtitle}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {ARTISTS.map((artist, index) => (
                <article
                  key={artist.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#262632] bg-[#121218] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#71717A]">
                      <span className="font-mono tabular-nums">0{index + 1}</span>
                      <span>
                        {artist.yearsExp}
                        <span aria-hidden="true" className="mx-1.5 text-[#3F3F52]">
                          ·
                        </span>
                        {artist.languages}
                      </span>
                    </div>

                    {/* Bespoke monoline flash artwork emblem */}
                    <div className="my-5 flex aspect-[4/3] items-center justify-center rounded-xl border border-[#262632] bg-[#0B0B10] p-6">
                      <ArtistSigil variant={artist.sigilVariant} className="h-full w-full max-w-[200px]" />
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-[#F4F4F6]">
                      {artist.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#D4FF00]">
                      {artist.role[lang]}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {artist.bio[lang]}
                    </p>
                    <p className="mt-4 text-xs text-[#71717A]">{artist.specialties[lang]}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => jumpToBooking(artist.featuredStyle, artist.id)}
                    className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#262632] bg-[#191922] px-4 py-2 text-xs font-semibold text-[#F4F4F6] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
                  >
                    <span>
                      {t.artists.bookWith} {artist.name.split(' ')[0]}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Section (WhatsApp, Instagram DM, Facebook DM) */}
        <BookingSection
          t={t}
          lang={lang}
          selectedStyle={bookingStyle}
          selectedArtist={bookingArtist}
          onStyleChange={setBookingStyle}
          onArtistChange={setBookingArtist}
        />

        {/* Google Reviews Section */}
        <ReviewsSection t={t} lang={lang} />

        {/* Visit & Hygiene Standards */}
        <section
          id="visit"
          className="border-t border-[#262632] bg-[#0D0D12] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-wide text-[#D4FF00]">
                  {t.visit.eyebrow}
                </p>
                <h2 className="mt-2 text-[clamp(1.9rem,3.2vw,2.6rem)] font-bold leading-[1.1] tracking-tight text-[#F4F4F6] [text-wrap:balance]">
                  {t.visit.title}
                </h2>

                <dl className="mt-8 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4FF00]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#71717A]">{t.visit.addressLabel}</dt>
                      <dd className="mt-1 font-medium text-[#F4F4F6]">
                        {STUDIO_CONFIG.addressLine}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4FF00]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-[#71717A]">{t.visit.hoursLabel}</dt>
                      <dd className="mt-1 font-medium tabular-nums text-[#F4F4F6]">
                        {STUDIO_CONFIG.hoursDisplay}
                      </dd>
                      <p className="mt-0.5 text-xs text-[#9CA3AF]">{t.visit.walkinsText}</p>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={STUDIO_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4FF00] px-5 py-2.5 text-sm font-semibold text-[#08080B] transition-colors hover:bg-[#E1FF47]"
                  >
                    <span>{t.visit.openMaps}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {t.visit.standards.map((std, idx) => (
                    <div
                      key={std.title}
                      className="rounded-2xl border border-[#262632] bg-[#121218] p-5"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#FF5C1A]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-3 text-sm font-semibold text-[#F4F4F6]">
                        {std.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                        {std.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Direct Channel Links */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <a
                    href={buildWhatsAppUrl(t.booking.form.templateIntro)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[54px] items-center justify-between rounded-xl border border-[#262632] bg-[#121218] px-4 py-3 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <WhatsAppIcon className="h-4 w-4" />
                      {t.visit.whatsappLabel}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                  </a>

                  <a
                    href={buildInstagramProfileUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[54px] items-center justify-between rounded-xl border border-[#262632] bg-[#121218] px-4 py-3 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-[#FF5C1A] hover:text-[#FF5C1A]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <InstagramIcon className="h-4 w-4" />
                      {t.visit.instagramLabel}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                  </a>

                  <a
                    href={buildFacebookProfileUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[54px] items-center justify-between rounded-xl border border-[#262632] bg-[#121218] px-4 py-3 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FacebookIcon className="h-4 w-4" />
                      {t.visit.facebookLabel}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer mirroring Header 3-zone navigation setup */}
      <footer className="border-t border-[#262632] bg-[#08080B] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top row: exact mirror of header (Logo — 4 nav links — Book Now CTA) */}
          <div className="flex flex-col gap-6 pb-8 md:flex-row md:items-center md:justify-between md:gap-8">
            <a
              href="#top"
              className="inline-flex w-fit whitespace-nowrap shrink-0 rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              aria-label={STUDIO_CONFIG.brandName}
            >
              <NexusLogo brandName={STUDIO_CONFIG.brandName} size="sm" />
            </a>

            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-x-7 gap-y-2"
            >
              <a
                href="#gallery"
                className="whitespace-nowrap shrink-0 text-sm font-medium text-[#A1A1AA] underline-offset-4 transition-colors duration-150 hover:text-[#F4F4F6] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              >
                {t.nav.gallery}
              </a>
              <a
                href="#artists"
                className="whitespace-nowrap shrink-0 text-sm font-medium text-[#A1A1AA] underline-offset-4 transition-colors duration-150 hover:text-[#F4F4F6] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              >
                {t.nav.artists}
              </a>
              <a
                href="#booking"
                className="whitespace-nowrap shrink-0 text-sm font-medium text-[#A1A1AA] underline-offset-4 transition-colors duration-150 hover:text-[#F4F4F6] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              >
                {t.nav.booking}
              </a>
              <a
                href="#reviews"
                className="whitespace-nowrap shrink-0 text-sm font-medium text-[#A1A1AA] underline-offset-4 transition-colors duration-150 hover:text-[#F4F4F6] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              >
                {t.nav.reviews}
              </a>
            </nav>

            <a
              href="#booking"
              className="inline-flex min-h-[40px] w-fit items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#D4FF00] px-5 py-2 text-sm font-semibold text-[#08080B] transition-colors duration-150 hover:bg-[#E1FF47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080B]"
            >
              {t.nav.cta}
            </a>
          </div>

          {/* Lower row: tagline + bilingual switcher + copyright & Connect column */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#262632] pt-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-7">
              <p className="max-w-[44ch] text-sm leading-relaxed text-[#9CA3AF]">
                {t.footer.tagline}
              </p>
              <div className="mt-4 overflow-x-auto pb-1">
                <LanguageSwitcher
                  current={lang}
                  onChange={setLang}
                  ariaLabel={t.footer.languageLabel}
                  compact
                />
              </div>
              <p className="mt-6 text-xs text-[#71717A]">{t.footer.copyright}</p>
            </div>

            <div className="md:col-span-5 md:flex md:flex-col md:items-end">
              <div className="w-full md:w-auto">
                <h3 className="text-xs font-semibold text-[#F4F4F6]">
                  {t.footer.socialTitle}
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm text-[#9CA3AF]">
                  <li>
                    <a
                      href={buildWhatsAppUrl(t.booking.form.templateIntro)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#D4FF00]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>{STUDIO_CONFIG.whatsappDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildInstagramProfileUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#FF5C1A]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      <span>instagram.com/{STUDIO_CONFIG.instagramHandle}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildFacebookProfileUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#60A5FA]"
                    >
                      <FacebookIcon className="h-3.5 w-3.5" />
                      <span>facebook.com/{STUDIO_CONFIG.facebookPage}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#262632] pt-6 text-center">
            <a
              href={STUDIO_CONFIG.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex text-xs font-medium text-[#A1A1AA] underline underline-offset-4 transition-colors hover:text-[#D4FF00]"
            >
              {t.footer.developedBy}
            </a>
          </div>
        </div>
      </footer>

      {/* Instant Customer Support Chat Widget */}
      <ChatWidget t={t} />
    </div>
  );
}
