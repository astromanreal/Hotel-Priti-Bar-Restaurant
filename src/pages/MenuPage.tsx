import { useMemo, useState } from 'react';
import { MessageCircle, Phone, Search, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  VENUE,
} from '../data/venueConfig';

export function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('all');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.diet.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.id === selectedCategory);

  const groupedSections = useMemo(() => {
    if (selectedCategory !== 'all') {
      return activeCategoryMeta ? [{ category: activeCategoryMeta, items: filteredItems }] : [];
    }
    return MENU_CATEGORIES.filter((c) => c.id !== 'all')
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.category === category.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, activeCategoryMeta, filteredItems]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-8 border-b border-[#e5d8c8] dark:border-[#2c2520]">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
            Food &amp; Bar Menu
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
            Kitchen &amp; Bar Selections
          </h1>
          <p className="text-base leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
            {activeCategoryMeta?.description}
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c6a5a] dark:text-[#a89886]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes or drinks..."
            aria-label="Search menu items"
            className="w-full rounded-lg border border-[#d6c3ac] dark:border-[#3c342d] bg-[#fcf9f4] dark:bg-[#1e1a16] py-2.5 pl-10 pr-9 text-sm text-[#241e1a] dark:text-[#f3ece1] placeholder:text-[#8c7a6a] dark:placeholder:text-[#8a7c6d] focus:border-[#c9862d] dark:focus:border-[#e5a952] outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#7c6a5a] hover:text-[#241e1a] dark:text-[#a89886] dark:hover:text-[#f3ece1] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2"
      >
        {MENU_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category.id)}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                isActive
                  ? 'border-[#241e1a] bg-[#241e1a] text-[#fcf9f4] dark:border-[#e5a952] dark:bg-[#e5a952] dark:text-[#151210]'
                  : 'border-[#e0d2c0] dark:border-[#362f29] bg-[#f6efe4] dark:bg-[#1d1916] text-[#4a3e34] dark:text-[#cbbca9] hover:border-[#c9862d] dark:hover:border-[#e5a952]'
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Menu Listings */}
      {groupedSections.length === 0 ? (
        <div className="rounded-xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#f6efe4] dark:bg-[#1d1916] p-12 text-center space-y-3">
          <p className="font-display text-2xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
            No menu items matched “{query}”
          </p>
          <p className="text-sm text-[#5f5043] dark:text-[#b4a390]">
            Try another keyword or clear your filters to see all dishes and drinks.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
            className="inline-flex min-h-[40px] items-center rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-4 py-2 text-sm font-medium text-[#fcf9f4] dark:text-[#151210] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {groupedSections.map(({ category, items }) => (
            <section key={category.id} className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-3 border-b border-[#e5d8c8] dark:border-[#2e2721]">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                  {category.label}
                </h2>
                <p className="text-xs text-[#6f5e4f] dark:text-[#a89886] tabular-nums">
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#fcf9f4] dark:bg-[#1d1916] p-5 theme-transition"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-lg font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                          {item.name}
                        </h3>
                        <span className="tabular-nums text-base font-semibold text-[#a5691a] dark:text-[#e5a952] whitespace-nowrap shrink-0">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="text-xs text-[#6f5e4f] dark:text-[#a89886]">
                        {item.diet}
                        {item.spice ? ` · ${item.spice}` : ''}
                        {item.signature ? ' · House Favorite' : ''}
                      </p>
                      <p className="pt-1 text-sm leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Footer Note & Quick Inquiry CTA */}
      <div className="rounded-xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#f6efe4] dark:bg-[#1c1815] p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 theme-transition">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-sm font-semibold text-[#241e1a] dark:text-[#f3ece1]">
            Placeholder Menu Pricing &amp; Responsible Service
          </p>
          <p className="text-xs leading-relaxed text-[#5f5043] dark:text-[#b4a390]">
            {VENUE.responsibleService.taxNote} {VENUE.responsibleService.body}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={VENUE.contact.phoneTel}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-4 py-2 text-sm font-medium text-[#fcf9f4] dark:text-[#151210] whitespace-nowrap"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call to Order</span>
          </a>
          <a
            href={buildWhatsAppUrl(
              'Hello Hotel Priti Bar & Restaurant! I would like to ask about today’s specials and menu prices.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#a95138] px-4 py-2 text-sm font-medium text-[#fcf9f4] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
