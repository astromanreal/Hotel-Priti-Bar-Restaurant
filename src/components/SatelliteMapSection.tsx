import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { VENUE } from '../data/venueConfig';

interface SatelliteMapSectionProps {
  variant?: 'footer' | 'full';
}

export function SatelliteMapSection({ variant = 'footer' }: SatelliteMapSectionProps) {
  const isFull = variant === 'full';

  return (
    <section
      aria-label="Satellite view map of Hotel Priti Bar and Restaurant"
      className={
        isFull
          ? 'w-full'
          : 'w-full border-t border-[#e5d8c8] dark:border-[#2c2520] bg-[#f6efe4] dark:bg-[#191512] theme-transition'
      }
    >
      <div
        className={
          isFull
            ? 'w-full'
            : 'mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12'
        }
      >
        {!isFull && (
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
                Satellite Location Pin
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                Find Hotel Priti in Goa
              </h2>
              <p className="text-sm text-[#5f5043] dark:text-[#c7b8a6] flex flex-wrap items-center gap-x-2 gap-y-1">
                <MapPin className="h-4 w-4 shrink-0 text-[#a5691a] dark:text-[#e5a952]" aria-hidden="true" />
                <span>{VENUE.address.fullFormatted}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-medium">{VENUE.coordinates.display}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={VENUE.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-4 py-2.5 text-sm font-medium text-[#fcf9f4] dark:text-[#151210] hover:bg-[#362f29] dark:hover:bg-[#d79941] transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={VENUE.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#d6c3ac] dark:border-[#423932] bg-[#fcf9f4] dark:bg-[#221d19] px-4 py-2.5 text-sm font-medium text-[#241e1a] dark:text-[#f3ece1] hover:border-[#a5691a] dark:hover:border-[#e5a952] transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Maps</span>
              </a>
            </div>
          </div>
        )}

        <div
          className={
            isFull
              ? 'overflow-hidden border-y border-[#dccab5] dark:border-[#362f29] bg-[#e9dccb] dark:bg-[#211c18]'
              : 'overflow-hidden rounded-xl border border-[#dccab5] dark:border-[#362f29] bg-[#e9dccb] dark:bg-[#211c18]'
          }
        >
          <iframe
            title="Hotel Priti Bar & Restaurant Satellite View Map (15.3759854, 73.8822621)"
            src={VENUE.mapsEmbedUrl}
            className={
              isFull
                ? 'block h-[420px] sm:h-[500px] w-full border-0'
                : 'block h-[300px] sm:h-[360px] w-full border-0'
            }
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <p
          className={
            isFull
              ? 'mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-3 text-xs text-[#6f5e4f] dark:text-[#a89886]'
              : 'pt-3 text-xs text-[#6f5e4f] dark:text-[#a89886]'
          }
        >
          Extra zoomed-in satellite view (zoom 20) centered on exact coordinates{' '}
          <span className="tabular-nums font-medium text-[#4a3e34] dark:text-[#d8c4ae]">
            {VENUE.coordinates.display}
          </span>
          . Zoom out slightly to preview surrounding approach roads.
        </p>
      </div>
    </section>
  );
}
