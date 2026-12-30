import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ARTISTS, ARTWORKS, ArtworkItem, LangCode, StyleCategory } from '../data/studioData';
import { TranslationPack } from '../data/translations';

interface GallerySectionProps {
  t: TranslationPack;
  lang: LangCode;
  onBookStyle: (style: Exclude<StyleCategory, 'all'>, artistId: string) => void;
}

const FILTER_KEYS: StyleCategory[] = [
  'all',
  'cyber',
  'botanical',
  'realism',
  'ornamental',
  'color',
];

export const GallerySection: React.FC<GallerySectionProps> = ({ t, lang, onBookStyle }) => {
  const [activeFilter, setActiveFilter] = useState<StyleCategory>('all');
  const [selectedArtwork, setSelectedArtwork] = useState<ArtworkItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleWorks =
    activeFilter === 'all'
      ? ARTWORKS
      : ARTWORKS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedArtwork) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArtwork(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedArtwork]);

  const getArtistName = (artistId: string) =>
    ARTISTS.find((artist) => artist.id === artistId)?.name ?? 'Nexus Ink';

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#D4FF00]">
            {t.gallery.eyebrow}
          </p>
          <h2 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-tight text-[#F4F4F6] [text-wrap:balance]">
            {t.gallery.title}
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#A1A1AA]">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Interactive style filter buttons */}
        <div
          role="group"
          aria-label="Filter gallery by tattoo style"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#262632] bg-[#121218] p-1.5"
        >
          {FILTER_KEYS.map((key) => {
            const isActive = key === activeFilter;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                aria-pressed={isActive}
                className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] ${
                  isActive
                    ? 'bg-[#D4FF00] text-[#08080B]'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F6]'
                }`}
              >
                {t.gallery.filters[key]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric bento artwork grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12">
        {visibleWorks.map((item) => {
          const isSingleFiltered = activeFilter !== 'all';
          const spanClass = isSingleFiltered ? 'md:col-span-6' : item.gridSpanClass;
          const imgFailed = failedImages[item.id];

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedArtwork(item)}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#262632] bg-[#121218] text-left transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#3F3F52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] ${spanClass}`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#191922] ${
                  item.id === 'cyber-sleeve-01' && !isSingleFiltered
                    ? 'aspect-[3/4] md:h-full md:aspect-auto md:min-h-[540px]'
                    : 'aspect-[4/3]'
                }`}
              >
                {!imgFailed ? (
                  <img
                    src={item.image}
                    alt={`${item.title[lang]} — ${item.subtitle[lang]}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#191922] via-[#121218] to-[#1E1E2A] p-6 text-center">
                    <span className="font-display text-lg font-semibold text-[#E4E4E7]">
                      {item.title[lang]}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080B]/92 via-[#08080B]/28 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <p className="text-xs text-[#D4D4D8]">
                      <span>{item.subtitle[lang]}</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#71717A]">
                        ·
                      </span>
                      <span className="tabular-nums">{item.hours}</span>
                    </p>
                    <h3 className="mt-1 truncate text-xl font-semibold tracking-tight text-[#F4F4F6]">
                      {item.title[lang]}
                    </h3>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#08080B]/80 text-[#D4FF00] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen accessible lightbox */}
      {selectedArtwork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08080B]/90 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setSelectedArtwork(null)}
        >
          <div
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-[#262632] bg-[#121218] md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#08080B] md:col-span-7">
              <img
                src={selectedArtwork.image}
                alt={selectedArtwork.title[lang]}
                referrerPolicy="no-referrer"
                className="h-full max-h-[60vh] w-full object-cover md:max-h-[82vh]"
              />
            </div>

            <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-8">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-medium text-[#D4FF00]">
                    {selectedArtwork.subtitle[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedArtwork(null)}
                    aria-label={t.gallery.close}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#262632] text-[#E4E4E7] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3
                  id="lightbox-title"
                  className="mt-3 text-2xl font-bold tracking-tight text-[#F4F4F6]"
                >
                  {selectedArtwork.title[lang]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {selectedArtwork.description[lang]}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#262632] pt-5 text-sm">
                  <div>
                    <dt className="text-xs text-[#71717A]">{t.gallery.artistLabel}</dt>
                    <dd className="mt-1 font-medium text-[#F4F4F6]">
                      {getArtistName(selectedArtwork.artistId)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#71717A]">{t.gallery.placementLabel}</dt>
                    <dd className="mt-1 font-medium text-[#F4F4F6]">
                      {selectedArtwork.placementKey}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#71717A]">{t.gallery.sizeLabel}</dt>
                    <dd className="mt-1 font-mono tabular-nums text-[#F4F4F6]">
                      {selectedArtwork.sizeCm}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#71717A]">{t.gallery.sessionLabel}</dt>
                    <dd className="mt-1 font-mono tabular-nums text-[#F4F4F6]">
                      {selectedArtwork.hours} · {selectedArtwork.year}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => {
                  onBookStyle(selectedArtwork.category, selectedArtwork.artistId);
                  setSelectedArtwork(null);
                }}
                className="mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4FF00] px-5 py-3 text-sm font-semibold text-[#08080B] transition-colors hover:bg-[#E1FF47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              >
                {t.gallery.bookThisStyle}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
