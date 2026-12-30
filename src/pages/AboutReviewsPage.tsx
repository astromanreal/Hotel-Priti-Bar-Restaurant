import { ExternalLink, ShieldCheck, Star } from 'lucide-react';
import { IMAGES, type PageId, SAMPLE_REVIEWS, VENUE } from '../data/venueConfig';
import { ResilientImage } from '../components/ResilientImage';

interface AboutReviewsPageProps {
  onNavigate: (page: PageId) => void;
}

const HOSPITALITY_VALUES = [
  {
    number: '01.',
    title: 'Freshly Cooked to Order',
    description:
      'From coastal masala pastes to tandoor marinades, plates are prepared warm and balanced rather than rushed from pre-cooked trays.',
  },
  {
    number: '02.',
    title: 'Comfortable for Everyone',
    description:
      'A relaxed neighborhood layout welcoming families for Sunday lunch, friends gathering over drinks, and visiting travelers exploring Goa.',
  },
  {
    number: '03.',
    title: 'Responsible Bar Hospitality',
    description:
      'Thoughtful mocktails alongside classic pours, clear age verification, and helpful support for arranging safe transport home.',
  },
];

export function AboutReviewsPage({ onNavigate }: AboutReviewsPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
            About {VENUE.shortName}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-[#241e1a] dark:text-[#f3ece1]">
            An easygoing Goan table and evening bar
          </h1>
          <p className="text-base leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
            Situated in Goa at exact coordinates{' '}
            <span className="tabular-nums font-medium text-[#241e1a] dark:text-[#f3ece1]">
              {VENUE.coordinates.display}
            </span>
            , {VENUE.name} brings together coastal seafood, comforting Indian mains, smoky tandoor
            plates, and a welcoming bar under one terracotta roof.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#5f5043] dark:text-[#b4a390]">
            {VENUE.owner.story[0]}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={VENUE.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-5 py-2.5 text-sm font-medium text-[#fcf9f4] dark:text-[#151210] hover:bg-[#362f29] dark:hover:bg-[#d79941] transition-colors whitespace-nowrap"
            >
              <span>Write a Review on Google Maps</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#d6c3ac] dark:border-[#423932] bg-[#f6efe4] dark:bg-[#1e1a16] px-5 py-2.5 text-sm font-medium text-[#241e1a] dark:text-[#f3ece1] hover:border-[#a5691a] dark:hover:border-[#e5a952] transition-colors whitespace-nowrap cursor-pointer"
            >
              Visit or Contact Us
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#ebdfd0] dark:bg-[#27221e]">
          <ResilientImage
            src={IMAGES.exterior}
            alt="Twilight exterior of Hotel Priti Bar & Restaurant in Goa"
            className="h-full min-h-[300px] w-full object-cover"
          />
        </div>
      </section>

      {/* Hospitality Values */}
      <section className="space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
            How We Host
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
            What You Can Expect Every Visit
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOSPITALITY_VALUES.map((val) => (
            <div
              key={val.number}
              className="rounded-xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#f6efe4] dark:bg-[#1d1916] p-6 space-y-2.5 theme-transition"
            >
              <p className="text-sm font-semibold tabular-nums text-[#a95138] dark:text-[#e5a952]">
                {val.number}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                {val.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Highlights */}
      <section className="space-y-8">
        <div className="rounded-2xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#fcf9f4] dark:bg-[#1d1916] p-6 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 theme-transition">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
              Google Rating Snapshot
            </p>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-4xl sm:text-5xl font-semibold tabular-nums text-[#241e1a] dark:text-[#f3ece1]">
                {VENUE.rating.score}
              </span>
              <div className="flex items-center gap-1 text-[#c9862d] dark:text-[#e5a952]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5" fill="currentColor" strokeWidth={1.5} />
                ))}
              </div>
              <span className="text-sm text-[#5f5043] dark:text-[#b4a390] tabular-nums">
                {VENUE.rating.reviewCount} reviews
              </span>
            </div>
            <p className="text-xs text-[#6f5e4f] dark:text-[#a89886]">{VENUE.rating.note}</p>
          </div>

          <a
            href={VENUE.writeReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#a95138] px-5 py-2.5 text-sm font-semibold text-[#fcf9f4] hover:bg-[#8c3f2a] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Write a Review on Google Maps</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#fcf9f4] dark:bg-[#1d1916] p-6 space-y-4 theme-transition"
            >
              <div className="space-y-3">
                <div
                  className="flex items-center gap-1 text-[#c9862d] dark:text-[#e5a952]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4"
                      fill={idx < review.rating ? 'currentColor' : 'none'}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="text-sm leading-relaxed text-[#463a30] dark:text-[#d8c8b6]">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="pt-3 border-t border-[#efe5d7] dark:border-[#2c2520] text-xs space-y-0.5">
                <p className="font-semibold text-[#241e1a] dark:text-[#f3ece1]">{review.author}</p>
                <p className="text-[#6f5e4f] dark:text-[#a89886]">
                  {review.visitType} · {review.label}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Responsible Service Notice */}
      <section className="rounded-xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#f6efe4] dark:bg-[#1c1815] p-6 sm:p-8 flex flex-col sm:flex-row gap-4 sm:items-start theme-transition">
        <ShieldCheck
          className="h-6 w-6 shrink-0 text-[#a95138] dark:text-[#e5a952] mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1.5">
          <h3 className="font-display text-lg font-semibold text-[#241e1a] dark:text-[#f3ece1]">
            {VENUE.responsibleService.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
            {VENUE.responsibleService.body}
          </p>
        </div>
      </section>
    </div>
  );
}
