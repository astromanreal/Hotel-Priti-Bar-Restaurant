import { type FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, VENUE } from '../data/venueConfig';
import { SatelliteMapSection } from '../components/SatelliteMapSection';

interface ReservationForm {
  name: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  occasion: string;
  notes: string;
}

const INITIAL_FORM: ReservationForm = {
  name: '',
  phone: '',
  guests: '4',
  date: '',
  time: '19:30',
  occasion: 'Dinner',
  notes: '',
};

export function ContactLocationPage() {
  const [form, setForm] = useState<ReservationForm>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<ReservationForm | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your name so we can note your inquiry.');
      return;
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 7) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    if (!form.date) {
      setError('Please choose a preferred date for your visit.');
      return;
    }
    setError('');
    setSubmittedData({ ...form });
  };

  const whatsappSummaryUrl = submittedData
    ? buildWhatsAppUrl(
        `Hello ${VENUE.name}! Table inquiry:\nName: ${submittedData.name}\nPhone: ${submittedData.phone}\nGuests: ${submittedData.guests}\nDate: ${submittedData.date} at ${submittedData.time}\nOccasion: ${submittedData.occasion}${submittedData.notes ? `\nNotes: ${submittedData.notes}` : ''}`
      )
    : buildWhatsAppUrl();

  return (
    <div className="space-y-16 sm:space-y-20 pt-12 sm:pt-16">
      {/* Header */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
            Contact &amp; Location
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
            Reserve a Table or Drop By
          </h1>
          <p className="text-base leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
            Call or message us directly for same-day tables, group seating, or directions to{' '}
            {VENUE.name} in Goa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={VENUE.contact.phoneTel}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-5 py-2.5 text-sm font-medium text-[#fcf9f4] dark:text-[#151210] hover:bg-[#362f29] dark:hover:bg-[#d79941] transition-colors whitespace-nowrap"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">Call {VENUE.contact.phoneDisplay}</span>
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#a95138] px-5 py-2.5 text-sm font-medium text-[#fcf9f4] hover:bg-[#8c3f2a] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Message on WhatsApp</span>
          </a>
          <a
            href={VENUE.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#d6c3ac] dark:border-[#423932] bg-[#f6efe4] dark:bg-[#1e1a16] px-5 py-2.5 text-sm font-medium text-[#241e1a] dark:text-[#f3ece1] hover:border-[#a5691a] dark:hover:border-[#e5a952] transition-colors whitespace-nowrap"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>

      {/* Details & Reservation Form */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Venue Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#f6efe4] dark:bg-[#1d1916] p-6 space-y-5 theme-transition">
            <div className="flex items-start gap-3">
              <MapPin
                className="h-5 w-5 shrink-0 text-[#a5691a] dark:text-[#e5a952] mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <h2 className="font-display text-lg font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                  Address Placeholder
                </h2>
                <p className="text-sm leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
                  {VENUE.address.line1}
                  <br />
                  {VENUE.address.line2}
                </p>
                <p className="text-xs tabular-nums text-[#6f5e4f] dark:text-[#a89886]">
                  Exact coordinates: {VENUE.coordinates.display}
                </p>
              </div>
            </div>

            <div className="border-t border-[#e0d2c0] dark:border-[#2f2822] pt-5 flex items-start gap-3">
              <Phone
                className="h-5 w-5 shrink-0 text-[#a5691a] dark:text-[#e5a952] mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1 text-sm">
                <h2 className="font-display text-lg font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                  Phone &amp; WhatsApp
                </h2>
                <p>
                  <a
                    href={VENUE.contact.phoneTel}
                    className="tabular-nums font-medium text-[#241e1a] dark:text-[#f3ece1] hover:text-[#a5691a] dark:hover:text-[#e5a952]"
                  >
                    {VENUE.contact.phoneDisplay}
                  </a>{' '}
                  <span className="text-xs text-[#6f5e4f] dark:text-[#a89886]">(Mobile / WhatsApp)</span>
                </p>
                <p className="tabular-nums text-[#5f5043] dark:text-[#b4a390]">
                  {VENUE.contact.secondaryPhoneDisplay}
                </p>
              </div>
            </div>

            <div className="border-t border-[#e0d2c0] dark:border-[#2f2822] pt-5 flex items-start gap-3">
              <Mail
                className="h-5 w-5 shrink-0 text-[#a5691a] dark:text-[#e5a952] mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1 text-sm">
                <h2 className="font-display text-lg font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                  Email
                </h2>
                <p className="text-[#52453a] dark:text-[#c7b8a6] break-all">
                  {VENUE.contact.email}
                </p>
              </div>
            </div>

            <div className="border-t border-[#e0d2c0] dark:border-[#2f2822] pt-5 flex items-start gap-3">
              <Clock
                className="h-5 w-5 shrink-0 text-[#a5691a] dark:text-[#e5a952] mt-0.5"
                aria-hidden="true"
              />
              <div className="w-full space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                  Opening Hours
                </h2>
                <dl className="space-y-1.5 text-sm">
                  {VENUE.hours.map((row) => (
                    <div key={row.days} className="flex items-center justify-between gap-4">
                      <dt className="text-[#52453a] dark:text-[#c7b8a6]">{row.days}</dt>
                      <dd className="tabular-nums font-medium text-[#241e1a] dark:text-[#f3ece1] whitespace-nowrap">
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#fcf9f4] dark:bg-[#1a1613] p-5 text-xs leading-relaxed text-[#5f5043] dark:text-[#b4a390]">
            <strong className="font-semibold text-[#241e1a] dark:text-[#e6d8c7]">
              {VENUE.responsibleService.title}:
            </strong>{' '}
            {VENUE.responsibleService.body}
          </div>
        </div>

        {/* Reservation Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#e5d8c8] dark:border-[#2e2721] bg-[#fcf9f4] dark:bg-[#1d1916] p-6 sm:p-8 theme-transition">
            {submittedData ? (
              <div className="space-y-5 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-7 w-7 shrink-0 text-[#a5691a] dark:text-[#e5a952]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                      Inquiry Ready to Send
                    </h2>
                    <p className="text-sm leading-relaxed text-[#52453a] dark:text-[#c7b8a6]">
                      Thank you, <strong>{submittedData.name}</strong>. Your table request for{' '}
                      <span className="tabular-nums">{submittedData.guests}</span> guests on{' '}
                      <span className="tabular-nums">{submittedData.date}</span> at{' '}
                      <span className="tabular-nums">{submittedData.time}</span> has been prepared.
                      Because this site runs without a backend mail server, send it instantly via
                      WhatsApp or call us directly to confirm.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#a95138] px-5 py-2.5 text-sm font-medium text-[#fcf9f4] hover:bg-[#8c3f2a] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={VENUE.contact.phoneTel}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-5 py-2.5 text-sm font-medium text-[#fcf9f4] dark:text-[#151210] whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Restaurant</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-[#d6c3ac] dark:border-[#423932] px-4 py-2 text-sm font-medium text-[#4a3e34] dark:text-[#d8c4ae] cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="space-y-1">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
                    Table Reservation &amp; Inquiry
                  </h2>
                  <p className="text-sm text-[#5f5043] dark:text-[#b4a390]">
                    Share your preferred time and party size.
                  </p>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#a95138]/40 bg-[#a95138]/10 px-4 py-2.5 text-sm text-[#8c3f2a] dark:text-[#f2b8a7]"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="res-name"
                      className="block text-sm font-medium text-[#241e1a] dark:text-[#f3ece1]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-[#d6c3ac] dark:border-[#3c342d] bg-[#fcf9f4] dark:bg-[#151210] px-3.5 py-2.5 text-sm text-[#241e1a] dark:text-[#f3ece1] focus:border-[#c9862d] dark:focus:border-[#e5a952] outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="res-phone"
                      className="block text-sm font-medium text-[#241e1a] dark:text-[#f3ece1]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-lg border border-[#d6c3ac] dark:border-[#3c342d] bg-[#fcf9f4] dark:bg-[#151210] px-3.5 py-2.5 text-sm text-[#241e1a] dark:text-[#f3ece1] tabular-nums focus:border-[#c9862d] dark:focus:border-[#e5a952] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="res-guests"
                      className="block text-sm font-medium text-[#241e1a] dark:text-[#f3ece1]"
                    >
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full rounded-lg border border-[#d6c3ac] dark:border-[#3c342d] bg-[#fcf9f4] dark:bg-[#151210] px-3.5 py-2.5 text-sm text-[#241e1a] dark:text-[#f3ece1] tabular-nums focus:border-[#c9862d] dark:focus:border-[#e5a952] outline-none"
                    >
                      {['1', '2', '3', '4', '5', '6', '8', '10+'].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === '1' ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="res-date"
                      className="block text-sm font-medium text-[#241e1a] dark:text-[#f3ece1]"
                    >
                      Date *
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-lg border border-[#d6c3ac] dark:border-[#3c342d] bg-[#fcf9f4] dark:bg-[#151210] px-3.5 py-2.5 text-sm text-[#241e1a] dark:text-[#f3ece1] tabular-nums focus:border-[#c9862d] dark:focus:border-[#e5a952] outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="res-time"
                      className="block text-sm font-medium text-[#241e1a] dark:text-[#f3ece1]"
                    >
                      Preferred Time
                    </label>
                    <input
                      id="res-time"
                      type="time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full rounded-lg border border-[#d6c3ac] dark:border-[#3c342d] bg-[#fcf9f4] dark:bg-[#151210] px-3.5 py-2.5 text-sm text-[#241e1a] dark:text-[#f3ece1] tabular-nums focus:border-[#c9862d] dark:focus:border-[#e5a952] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="res-occasion"
                    className="block text-sm font-medium text-[#241e1a] dark:text-[#f3ece1]"
                  >
                    Seating / Occasion
                  </label>
                  <select
                    id="res-occasion"
                    value={form.occasion}
                    onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                    className="w-full rounded-lg border border-[#d6c3ac] dark:border-[#3c342d] bg-[#fcf9f4] dark:bg-[#151210] px-3.5 py-2.5 text-sm text-[#241e1a] dark:text-[#f3ece1] focus:border-[#c9862d] dark:focus:border-[#e5a952] outline-none"
                  >
                    <option value="Dinner">Family Dinner</option>
                    <option value="Lunch">Seafood Lunch</option>
                    <option value="Bar Seating">Bar Counter &amp; Drinks</option>
                    <option value="Birthday / Celebration">Birthday / Group Celebration</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="res-notes"
                    className="block text-sm font-medium text-[#241e1a] dark:text-[#f3ece1]"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="High chair, dietary preferences, celebration note..."
                    className="w-full rounded-lg border border-[#d6c3ac] dark:border-[#3c342d] bg-[#fcf9f4] dark:bg-[#151210] px-3.5 py-2.5 text-sm text-[#241e1a] dark:text-[#f3ece1] focus:border-[#c9862d] dark:focus:border-[#e5a952] outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center rounded-lg bg-[#241e1a] dark:bg-[#e5a952] px-6 py-3 text-sm font-semibold text-[#fcf9f4] dark:text-[#151210] hover:bg-[#362f29] dark:hover:bg-[#d79941] transition-colors cursor-pointer"
                >
                  Prepare Reservation Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Full-Width Extra Zoomed-In Satellite View Map */}
      <div className="space-y-5 pb-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-wide text-[#a95138] dark:text-[#e5a952]">
              Exact Satellite Pin
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241e1a] dark:text-[#f3ece1]">
              Aerial View · {VENUE.coordinates.display}
            </h2>
          </div>
          <a
            href={VENUE.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#a95138] px-4 py-2 text-sm font-medium text-[#fcf9f4] hover:bg-[#8c3f2a] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
        </div>
        <SatelliteMapSection variant="full" />
      </div>
    </div>
  );
}
