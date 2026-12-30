import { User } from 'lucide-react';
import { VENUE } from '../data/venueConfig';

interface OwnerPortraitPlaceholderProps {
  aspectClass?: string;
}

export function OwnerPortraitPlaceholder({
  aspectClass = 'aspect-[4/5]',
}: OwnerPortraitPlaceholderProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#dccab5] dark:border-[#362f29] bg-gradient-to-b from-[#f0e6d8] to-[#e4d4bf] dark:from-[#241f1b] dark:to-[#1a1613] flex flex-col items-center justify-center p-8 text-center ${aspectClass}`}
      aria-label="Owner portrait photo placeholder"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#c9862d]/40 bg-[#fcf9f4]/80 dark:bg-[#27221e] text-[#a5691a] dark:text-[#e5a952] mb-5">
        <User className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <p className="font-display text-lg font-medium text-[#241e1a] dark:text-[#f3ece1]">
        {VENUE.owner.name}
      </p>
      <p className="mt-1 text-xs font-medium text-[#6f5e4f] dark:text-[#c7b8a6]">
        {VENUE.owner.role} · {VENUE.owner.since}
      </p>
      <p className="mt-4 max-w-[240px] text-xs leading-relaxed text-[#7c6a5a] dark:text-[#a89886]">
        Owner photo placeholder — {VENUE.owner.photoNote}
      </p>
    </div>
  );
}
