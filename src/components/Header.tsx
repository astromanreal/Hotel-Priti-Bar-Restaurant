import { useEffect, useState } from 'react';
import { Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { buildWhatsAppUrl, type PageId, VENUE } from '../data/venueConfig';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activePage, onNavigate, isDark, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [activePage]);

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5d8c8] dark:border-[#2c2520] bg-[#fcf9f4]/95 dark:bg-[#151210]/95 backdrop-blur-md theme-transition">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#241e1a] dark:text-[#f3ece1] hover:text-[#a5691a] dark:hover:text-[#e5a952] transition-colors whitespace-nowrap shrink-0"
        >
          {VENUE.shortName}
        </a>

        {/* Zone 2: Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#a5691a] dark:text-[#e5a952]'
                    : 'text-[#52453a] dark:text-[#cbbca9] hover:text-[#241e1a] dark:hover:text-[#f3ece1]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#c9862d] dark:bg-[#e5a952]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Prominent Dark / Light Mode Toggle + Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d6c3ac] dark:border-[#423932] bg-[#f6efe4] dark:bg-[#241f1b] px-3 sm:px-3.5 text-xs sm:text-sm font-semibold text-[#241e1a] dark:text-[#f3ece1] hover:border-[#c9862d] dark:hover:border-[#e5a952] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-[#e5a952]" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#a95138]" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#d6c3ac] dark:border-[#423932] bg-[#f6efe4] dark:bg-[#241f1b] text-[#241e1a] dark:text-[#f3ece1] cursor-pointer shrink-0"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[#e5d8c8] dark:border-[#2c2520] bg-[#fcf9f4] dark:bg-[#191512] px-4 py-5 space-y-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#f0e5d5] dark:bg-[#2a231e] text-[#a5691a] dark:text-[#e5a952]'
                      : 'text-[#3c3128] dark:text-[#dfd2c2] hover:bg-[#f6efe4] dark:hover:bg-[#221d19]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#e5d8c8] dark:border-[#2c2520]">
            <a
              href={VENUE.contact.phoneTel}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-3 py-2.5 text-sm font-medium text-[#fcf9f4] dark:text-[#151210] whitespace-nowrap"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Us</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#a95138] px-3 py-2.5 text-sm font-medium text-[#fcf9f4] whitespace-nowrap"
            >
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
