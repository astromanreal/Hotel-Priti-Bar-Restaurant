import { MessageCircle, Navigation, Phone } from 'lucide-react';
import { buildWhatsAppUrl, type PageId, VENUE } from '../data/venueConfig';
import { SatelliteMapSection } from './SatelliteMapSection';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery & Owner' },
  { id: 'about', label: 'About & Reviews' },
  { id: 'contact', label: 'Contact & Location' },
];

export function Footer({ activePage, onNavigate }: FooterProps) {
  return (
    <footer className="theme-transition">
      {/* Satellite View Map shown inside the footer strip on every page (Contact also features a full-width map above) */}
      {activePage !== 'contact' && <SatelliteMapSection variant="footer" />}

      <div className="border-t border-[#e5d8c8] dark:border-[#2c2520] bg-[#efe5d7] dark:bg-[#14110e] text-[#241e1a] dark:text-[#f3ece1] theme-transition">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand & Contact Actions */}
            <div className="md:col-span-5 space-y-4">
              <p className="font-display text-2xl font-semibold tracking-tight">
                {VENUE.name}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
                {VENUE.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={VENUE.contact.phoneTel}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-4 py-2 text-sm font-medium text-[#fcf9f4] dark:text-[#151210] hover:bg-[#362f29] dark:hover:bg-[#d79941] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">{VENUE.contact.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#a95138] px-4 py-2 text-sm font-medium text-[#fcf9f4] hover:bg-[#8c3f2a] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#7c6a5a] dark:text-[#a89886]">
                Explore
              </p>
              <ul className="space-y-2 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className="text-[#4a3e34] dark:text-[#d8c4ae] hover:text-[#a5691a] dark:hover:text-[#e5a952] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Address & Hours */}
            <div className="md:col-span-4 space-y-3 text-sm text-[#52453a] dark:text-[#c7b8a6]">
              <p className="text-xs font-semibold tracking-wide text-[#7c6a5a] dark:text-[#a89886]">
                Location &amp; Hours
              </p>
              <p className="leading-relaxed">
                {VENUE.address.line1}
                <br />
                {VENUE.address.line2}
              </p>
              <p className="tabular-nums text-xs text-[#6f5e4f] dark:text-[#a89886]">
                GPS: {VENUE.coordinates.display}
              </p>
              <p className="tabular-nums font-medium text-[#241e1a] dark:text-[#f3ece1]">
                {VENUE.hoursSummary}
              </p>
              <a
                href={VENUE.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#a95138] dark:text-[#e5a952] hover:underline"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </div>

          {/* Responsible Service & Copyright */}
          <div className="mt-10 pt-6 border-t border-[#d8c7b3] dark:border-[#2c2520] space-y-3">
            <p className="text-xs leading-relaxed text-[#5f5043] dark:text-[#b4a390]">
              <strong className="font-semibold text-[#241e1a] dark:text-[#e6d8c7]">
                {VENUE.responsibleService.title}:
              </strong>{' '}
              {VENUE.responsibleService.body}
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#6f5e4f] dark:text-[#9c8c7b]">
              <p>
                © {new Date().getFullYear()} {VENUE.name}. All rights reserved.
              </p>
              <p>{VENUE.responsibleService.taxNote}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
