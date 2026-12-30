import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
  type PageId,
  VENUE,
} from '../data/venueConfig';
import { OwnerPortraitPlaceholder } from '../components/OwnerPortraitPlaceholder';
import { ResilientImage } from '../components/ResilientImage';

interface GalleryOwnerPageProps {
  onNavigate: (page: PageId) => void;
}

const GALLERY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'dining', label: 'Dining' },
  { id: 'bar', label: 'Bar' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'events', label: 'Events' },
];

export function GalleryOwnerPage({ onNavigate }: GalleryOwnerPageProps) {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const handleFilterChange = (next: GalleryCategory) => {
    setFilter(next);
    setLightboxIndex(null);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">
      {/* Page Header */}
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
          Gallery &amp; Owner Story
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
          Our Space &amp; The People Behind It
        </h1>
        <p className="text-base leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
          Step inside the dining room, glowing amber bar, and terracotta verandah of{' '}
          {VENUE.name}.
        </p>
      </div>

      {/* Dedicated Owner Story Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start rounded-2xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#f6efe4] dark:bg-[#1c1815] p-6 sm:p-10 theme-transition">
        <div className="lg:col-span-4 max-w-sm mx-auto lg:mx-0 w-full">
          <OwnerPortraitPlaceholder aspectClass="aspect-[4/5]" />
        </div>
        <div className="lg:col-span-8 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
              Meet the Proprietor
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
              {VENUE.owner.name}
            </h2>
            <p className="text-sm text-[#6f5e4f] dark:text-[#b4a390]">
              {VENUE.owner.role} · {VENUE.owner.since}
            </p>
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#463a30] dark:text-[#d8c8b6]">
            {VENUE.owner.story.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-5 py-2.5 text-sm font-medium text-[#fcf9f4] dark:text-[#151210] hover:bg-[#362f29] dark:hover:bg-[#d79941] transition-colors cursor-pointer whitespace-nowrap"
            >
              Reserve a Table with Us
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Photo Grid */}
      <section className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
              Photo Collection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
              Dining, Bar, Exterior &amp; Events
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {GALLERY_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'border-[#241e1a] bg-[#241e1a] text-[#fcf9f4] dark:border-[#e5a952] dark:bg-[#e5a952] dark:text-[#151210]'
                      : 'border-[#e0d2c0] dark:border-[#362f29] bg-[#f6efe4] dark:bg-[#1d1916] text-[#4a3e34] dark:text-[#cbbca9] hover:border-[#c9862d] dark:hover:border-[#e5a952]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left overflow-hidden rounded-xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#fcf9f4] dark:bg-[#1d1916] hover:border-[#c9862d] dark:hover:border-[#e5a952] transition-all cursor-pointer focus-visible:outline-2"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ebdfd0] dark:bg-[#27221e]">
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackLabel={item.placeholderLabel ?? item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#151210]/70 text-[#fcf9f4] opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="p-5 space-y-1">
                <p className="text-xs font-medium capitalize text-[#a95138] dark:text-[#e5a952]">
                  {item.category}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#5f5043] dark:text-[#b4a390]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120e0b]/90 p-4 sm:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#3d342d] bg-[#1d1916] text-[#f3ece1] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#322b25] px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs capitalize text-[#e5a952]">
                  {activeItem.category} · {lightboxIndex + 1} / {visibleItems.length}
                </p>
                <p className="font-display text-lg font-semibold truncate">{activeItem.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#3d342d] text-[#f3ece1] hover:bg-[#2c2520] cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#151210]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.title}
                fallbackLabel={activeItem.placeholderLabel ?? activeItem.title}
                className="h-full w-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#151210]/75 border border-[#fcf9f4]/20 text-[#fcf9f4] hover:bg-[#151210] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#151210]/75 border border-[#fcf9f4]/20 text-[#fcf9f4] hover:bg-[#151210] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 text-sm text-[#cbbca9] border-t border-[#322b25]">
              {activeItem.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
