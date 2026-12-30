import React, { useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';
import { GOOGLE_REVIEWS, LANGUAGES, LangCode } from '../data/studioData';
import { TranslationPack } from '../data/translations';
import { GoogleGIcon } from './SocialIcons';

interface ReviewsSectionProps {
  t: TranslationPack;
  lang: LangCode;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ t, lang }) => {
  const [filterLang, setFilterLang] = useState<'all' | LangCode>('all');

  const filteredReviews =
    filterLang === 'all'
      ? GOOGLE_REVIEWS
      : GOOGLE_REVIEWS.filter((r) => r.langWritten === filterLang);

  return (
    <section id="reviews" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#D4FF00]">
            {t.reviews.eyebrow}
          </p>
          <h2 className="mt-2 text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-tight text-[#F4F4F6] [text-wrap:balance]">
            {t.reviews.title}
          </h2>
        </div>

        <a
          href={STUDIO_CONFIG.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] w-fit items-center gap-2 whitespace-nowrap rounded-lg border border-[#262632] bg-[#121218] px-4 py-2 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
        >
          <GoogleGIcon className="h-4 w-4 shrink-0" />
          <span>{t.reviews.writeReview}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* Rating summary bar + language filter */}
      <div className="mt-8 flex flex-col gap-6 border-y border-[#262632] py-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <span className="font-display text-5xl font-bold tabular-nums tracking-tight text-[#F4F4F6]">
            {STUDIO_CONFIG.ratingValue}
          </span>
          <div>
            <div className="flex items-center gap-1" aria-label="4.9 out of 5 stars">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="mt-1 text-sm text-[#A1A1AA]">{t.reviews.basedOn}</p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter reviews by original language"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[#262632] bg-[#121218] p-1"
        >
          <button
            type="button"
            onClick={() => setFilterLang('all')}
            aria-pressed={filterLang === 'all'}
            className={`min-h-[34px] whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
              filterLang === 'all'
                ? 'bg-[#D4FF00] text-[#08080B]'
                : 'text-[#A1A1AA] hover:text-[#F4F4F6]'
            }`}
          >
            {t.reviews.filterAll}
          </button>
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setFilterLang(item.code)}
              aria-pressed={filterLang === item.code}
              className={`min-h-[34px] whitespace-nowrap rounded-md px-2.5 text-xs font-medium transition-colors ${
                filterLang === item.code
                  ? 'bg-[#D4FF00] text-[#08080B]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F6]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredReviews.map((review) => (
          <article
            key={review.id}
            className="flex h-full flex-col justify-between rounded-2xl border border-[#262632] bg-[#121218] p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-0.5" aria-label={`${review.rating} stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#71717A]">
                  <GoogleGIcon className="h-3.5 w-3.5" />
                  <span>{review.relativeTime[lang]}</span>
                </span>
              </div>

              <blockquote className="mt-4 text-sm leading-relaxed text-[#E4E4E7]">
                “{review.quote[lang]}”
              </blockquote>
            </div>

            <footer className="mt-6 border-t border-[#262632] pt-4">
              <p className="text-sm font-semibold text-[#F4F4F6]">{review.author}</p>
              <p className="mt-0.5 text-xs text-[#9CA3AF]">
                <span>{review.origin}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#52525B]">
                  ·
                </span>
                <span>{review.styleTag}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#52525B]">
                  ·
                </span>
                <span>
                  {t.reviews.artistPrefix} {review.artistName}
                </span>
              </p>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
};
