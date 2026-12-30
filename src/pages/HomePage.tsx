import { ArrowRight, MessageCircle, Phone, Star } from 'lucide-react';
import {
  buildWhatsAppUrl,
  HIGHLIGHTS,
  IMAGES,
  MENU_ITEMS,
  type PageId,
  SAMPLE_REVIEWS,
  VENUE,
} from '../data/venueConfig';
import { ResilientImage } from '../components/ResilientImage';
import { OwnerPortraitPlaceholder } from '../components/OwnerPortraitPlaceholder';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured);

  return (
    <div className="space-y-16 sm:space-y-24 pb-16 sm:pb-24">
      {/* Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#151210]">
        <div className="relative min-h-[520px] sm:min-h-[600px] lg:min-h-[640px] flex items-end">
          <img
            src={IMAGES.hero}
            alt="Warm evening dining room and illuminated bar at Hotel Priti Bar & Restaurant in Goa"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#120e0b]/92 via-[#120e0b]/55 to-[#120e0b]/25"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="max-w-2xl space-y-5">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#e5a952]">
                {VENUE.address.regionLabel} · GPS {VENUE.coordinates.display}
              </p>
              <h1 className="font-display text-[clamp(2.35rem,5vw,4.1rem)] font-semibold leading-[1.08] tracking-tight text-[#fcf9f4]">
                {VENUE.name}
              </h1>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#eadfce]">
                {VENUE.tagline} Gather for fresh seafood, Goan classics, charcoal tandoor, and
                easy evening pours.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#e5a952] px-5 py-2.5 text-sm font-semibold text-[#151210] hover:bg-[#d79941] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={VENUE.contact.phoneTel}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#fcf9f4]/35 bg-[#151210]/55 backdrop-blur-sm px-4 py-2.5 text-sm font-medium text-[#fcf9f4] hover:bg-[#151210]/80 transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 text-[#e5a952]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#a95138] px-4 py-2.5 text-sm font-medium text-[#fcf9f4] hover:bg-[#8c3f2a] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#e5d8c8] dark:divide-[#322b25] rounded-xl border border-[#e0d2c0] dark:border-[#322b25] bg-[#fcf9f4] dark:bg-[#1e1a16] shadow-sm theme-transition">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="p-5 sm:p-6 space-y-1.5">
              <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
                {item.label}
              </p>
              <p className="font-display text-lg font-semibold text-[#241e1a] dark:text-[#f3ece1] tabular-nums">
                {item.value}
              </p>
              <p className="text-xs leading-relaxed text-[#5f5043] dark:text-[#bcae9c]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Food & Beverage Grid */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
              From Kitchen &amp; Bar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
              Featured Plates &amp; Pours
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#a5691a] dark:text-[#e5a952] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#fcf9f4] dark:bg-[#1d1916] hover:border-[#c9862d]/60 dark:hover:border-[#e5a952]/50 transition-all duration-200"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#ebdfd0] dark:bg-[#27221e]">
                <ResilientImage
                  src={item.image}
                  alt={item.name}
                  fallbackLabel={item.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#6f5e4f] dark:text-[#b4a390]">
                  <span>
                    {item.diet}
                    {item.spice ? ` · ${item.spice}` : ''}
                  </span>
                  <span className="tabular-nums font-semibold text-[#241e1a] dark:text-[#e5a952] text-sm">
                    ₹{item.price}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                  {item.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Owner Welcome Card */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-2xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#f6efe4] dark:bg-[#1c1815] p-6 sm:p-10 lg:p-12 theme-transition">
          <div className="lg:col-span-5 max-w-sm mx-auto w-full lg:mx-0">
            <OwnerPortraitPlaceholder aspectClass="aspect-[4/5]" />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
              A Word from the Host
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#241e1a] dark:text-[#f3ece1]">
              Welcoming neighbors and travelers to our table
            </h2>
            <blockquote className="text-base sm:text-lg leading-relaxed text-[#463a30] dark:text-[#dfd2c2]">
              “{VENUE.owner.shortQuote}”
            </blockquote>
            <div className="pt-1 text-sm text-[#6f5e4f] dark:text-[#b4a390]">
              <p className="font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                {VENUE.owner.name}
              </p>
              <p>
                {VENUE.owner.role} · {VENUE.owner.since}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-5 py-2.5 text-sm font-medium text-[#fcf9f4] dark:text-[#151210] hover:bg-[#362f29] dark:hover:bg-[#d79941] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Owner Story &amp; Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#d6c3ac] dark:border-[#423932] bg-[#fcf9f4] dark:bg-[#241f1b] px-5 py-2.5 text-sm font-medium text-[#241e1a] dark:text-[#f3ece1] hover:border-[#a5691a] dark:hover:border-[#e5a952] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Book a Table</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Customer Reviews */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
              Guest Notes · Sample Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
              What Diners Appreciate
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#a5691a] dark:text-[#e5a952] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>More About &amp; Reviews</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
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
    </div>
  );
}
