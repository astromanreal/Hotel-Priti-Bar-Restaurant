export type PageId = 'home' | 'menu' | 'gallery' | 'about' | 'contact';

export const IMAGES = {
  hero: '/src/assets/images/hero_hotel_priti_dining_1798644500117.jpg',
  seafood: '/src/assets/images/dish_goan_seafood_thali_1798644500152.jpg',
  tandoor: '/src/assets/images/dish_tandoor_kebabs_1798644501234.jpg',
  drinks: '/src/assets/images/drink_signature_mocktails_1798644501538.jpg',
  bar: '/src/assets/images/gallery_bar_counter_1798644500560.jpg',
  exterior: '/src/assets/images/gallery_exterior_courtyard_1798644500455.jpg',
} as const;

/**
 * EDITABLE VENUE CONFIGURATION
 * Replace bracketed placeholder values below with Hotel Priti Bar & Restaurant's
 * verified contact, address, rating, hours, owner, and compliance details.
 */
export const VENUE = {
  name: 'Hotel Priti Bar & Restaurant',
  shortName: 'Hotel Priti',
  tagline: 'Coastal Goan flavours, smoky tandoor plates, and unhurried evenings.',
  coordinates: {
    lat: 15.3759854,
    lng: 73.8822621,
    display: '15.3759854, 73.8822621',
  },
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=15.3759854,73.8822621&t=k&z=20&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=15.3759854,73.8822621',
  mapsPlaceUrl:
    'https://www.google.com/maps/search/?api=1&query=15.3759854,73.8822621',
  // EDIT: Replace with the restaurant's actual Google review link when available
  writeReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=15.3759854,73.8822621',

  // EDIT: Street address placeholders
  address: {
    line1: '[Street Address / House No., Nearby Landmark]',
    line2: '[Village / Town], Goa – [403XXX], India',
    regionLabel: 'Goa, India',
    fullFormatted:
      '[Street Address / House No., Nearby Landmark], [Village / Town], Goa – [403XXX]',
  },

  // EDIT: Phone & WhatsApp placeholders (use digits only for telHref/whatsappDigits)
  contact: {
    phoneDisplay: '+91 [98XXX XXXXX]',
    phoneTel: 'tel:+919800000000',
    secondaryPhoneDisplay: '+91 [0832 XXX XXXX]',
    whatsappDigits: '919800000000',
    whatsappDisplay: '+91 [98XXX XXXXX]',
    email: '[info@hotelpritigoa.example]',
    whatsappMessage:
      'Hello Hotel Priti Bar & Restaurant! I would like to inquire about a table reservation.',
  },

  // EDIT: Opening hours placeholders
  hours: [
    { days: 'Monday – Thursday', time: '[11:30 AM – 11:00 PM]' },
    { days: 'Friday – Sunday', time: '[11:30 AM – 11:30 PM]' },
    { days: 'Lunch Service', time: '[12:00 PM – 3:30 PM]' },
    { days: 'Dinner & Bar', time: '[6:30 PM – 11:30 PM]' },
  ],
  hoursSummary: 'Open daily [11:30 AM – 11:30 PM]',

  // EDIT: Google Rating placeholders
  rating: {
    score: '[4.X]',
    reviewCount: '[XXX]+',
    note: 'Editable placeholder — update with your live Google Maps rating and review count.',
  },

  // EDIT: Owner / Proprietor details
  owner: {
    name: '[Owner Full Name]',
    role: 'Founder & Proprietor',
    since: '[Est. YYYY]',
    photoNote: 'Replace with a 4:5 portrait photo of the owner or host family.',
    shortQuote:
      'Every table here is set the way we welcome guests at home in Goa—freshly cooked food, honest pours, and time to sit back together.',
    story: [
      '[Replace this paragraph with the real story of how Hotel Priti Bar & Restaurant began, who founded it, and the neighborhood community it serves in Goa.]',
      'Our kitchen balances everyday Goan comfort with classic Indian tandoor and coastal seafood plates, prepared fresh to order. Behind the bar, we keep things relaxed and straightforward—cold pours, house mocktails, and familiar bar bites made for long conversations.',
      'Whether you are stopping by for a weekday seafood lunch, a family celebration, or an easy evening drink, our team is glad to host you.',
    ],
  },

  // EDIT: Responsible-service and local compliance notices
  responsibleService: {
    title: 'Responsible Service Notice',
    body: '[Alcohol is served strictly to guests of legal drinking age in Goa (21+ years / update per current excise regulations). Valid photo ID may be requested. Please drink responsibly and arrange a safe ride or designated driver.]',
    taxNote: '[All menu prices shown are editable placeholders in ₹ and exclude applicable GST / taxes unless updated.]',
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage ?? VENUE.contact.whatsappMessage);
  return `https://wa.me/${VENUE.contact.whatsappDigits}?text=${msg}`;
}

export const HIGHLIGHTS = [
  {
    label: 'Coastal Kitchen',
    value: 'Fresh Goan & Seafood',
    detail: 'Daily coastal curries, rava fry, and local spice masalas.',
  },
  {
    label: 'Clay Oven & Grill',
    value: 'Tandoor & Biryanis',
    detail: 'Charcoal-finished kebabs, blistered breads, and slow-cooked rice.',
  },
  {
    label: 'Evening Bar',
    value: 'Mocktails & Spirits',
    detail: 'Kokum coolers, house mixes, and crisp bar bites.',
  },
  {
    label: 'Guest Rating',
    value: `${VENUE.rating.score} ★ Google`,
    detail: `${VENUE.rating.reviewCount} reviews · Editable placeholder`,
  },
] as const;

export type MenuCategoryId =
  | 'all'
  | 'starters'
  | 'goan-indian-mains'
  | 'seafood'
  | 'tandoor-breads'
  | 'biryanis'
  | 'bar-bites'
  | 'mocktails'
  | 'beverages';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  price: string; // Editable placeholder string in ₹
  diet: 'Veg' | 'Non-Veg' | 'Seafood' | 'Drink';
  spice?: 'Mild' | 'Medium' | 'Coastal Spicy';
  featured?: boolean;
  signature?: boolean;
  description: string;
  image?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'all',
    label: 'All Items',
    description: 'Browse our complete kitchen and bar selection. All prices in ₹ are editable placeholders.',
  },
  {
    id: 'starters',
    label: 'Starters',
    description: 'Warm small plates and crisp coastal appetizers to open the table.',
  },
  {
    id: 'goan-indian-mains',
    label: 'Goan & Indian Mains',
    description: 'Traditional Goan xacuti, vindaloo, and comforting North Indian gravies.',
  },
  {
    id: 'seafood',
    label: 'Seafood',
    description: 'Market-fresh fish, prawns, and squid cooked in classic coastal styles.',
  },
  {
    id: 'tandoor-breads',
    label: 'Tandoor & Breads',
    description: 'Charcoal-roasted skewers paired with blistered naans and rotis.',
  },
  {
    id: 'biryanis',
    label: 'Biryanis',
    description: 'Fragrant basmati rice layered with spiced vegetables, chicken, or prawns.',
  },
  {
    id: 'bar-bites',
    label: 'Bar Bites',
    description: 'Savory snacks designed for relaxed evenings at the counter or courtyard.',
  },
  {
    id: 'mocktails',
    label: 'Mocktails',
    description: 'Zero-proof coastal coolers crafted with kokum, lime, mint, and spice.',
  },
  {
    id: 'beverages',
    label: 'Beverages',
    description: 'Refreshing sodas, lassi, soft drinks, and house bar pour placeholders.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-1',
    name: 'Goan Chilly Chicken',
    category: 'starters',
    price: '[320]',
    diet: 'Non-Veg',
    spice: 'Coastal Spicy',
    description: 'Wok-tossed boneless chicken with green chillies, curry leaves, and tangy garlic glaze.',
  },
  {
    id: 'st-2',
    name: 'Crispy Paneer Cafreal',
    category: 'starters',
    price: '[290]',
    diet: 'Veg',
    spice: 'Medium',
    description: 'Soft cottage cheese tossed in vibrant coriander, mint, and whole-spice green masala.',
  },
  {
    id: 'st-3',
    name: 'Prawn Rava Fry',
    category: 'starters',
    price: '[460]',
    diet: 'Seafood',
    spice: 'Coastal Spicy',
    featured: true,
    signature: true,
    image: IMAGES.seafood,
    description: 'Jumbo prawns marinated in red Kashmiri chilli paste and coated in crisp golden semolina.',
  },
  {
    id: 'st-4',
    name: 'Stuffed Mushroom Masala',
    category: 'starters',
    price: '[260]',
    diet: 'Veg',
    spice: 'Mild',
    description: 'Button mushrooms filled with herbed cheese and mild peppercorn masala.',
  },

  // Goan & Indian Mains
  {
    id: 'mn-1',
    name: 'Chicken Xacuti',
    category: 'goan-indian-mains',
    price: '[380]',
    diet: 'Non-Veg',
    spice: 'Coastal Spicy',
    signature: true,
    description: 'Slow-roasted coconut, poppy seed, and Goan spice curry served piping hot.',
  },
  {
    id: 'mn-2',
    name: 'Goan Veg Caldine',
    category: 'goan-indian-mains',
    price: '[310]',
    diet: 'Veg',
    spice: 'Mild',
    description: 'Silky golden coconut-turmeric gravy with seasonal vegetables and raw mango notes.',
  },
  {
    id: 'mn-3',
    name: 'Butter Chicken Classic',
    category: 'goan-indian-mains',
    price: '[390]',
    diet: 'Non-Veg',
    spice: 'Mild',
    description: 'Tandoor-charred chicken simmered in a velvety tomato, cashew, and kasuri methi sauce.',
  },
  {
    id: 'mn-4',
    name: 'Dal Tadka & Jeera Rice Combo',
    category: 'goan-indian-mains',
    price: '[270]',
    diet: 'Veg',
    spice: 'Mild',
    description: 'Yellow lentils finished with ghee-tempered cumin, garlic, and dried red chillies.',
  },

  // Seafood
  {
    id: 'sf-1',
    name: 'Kingfish Masala Rava Fry',
    category: 'seafood',
    price: '[520]',
    diet: 'Seafood',
    spice: 'Coastal Spicy',
    signature: true,
    description: 'Thick local surmai steak crusted in spiced semolina and shallow-fried golden.',
  },
  {
    id: 'sf-2',
    name: 'Goan Prawn Curry & Steamed Rice',
    category: 'seafood',
    price: '[490]',
    diet: 'Seafood',
    spice: 'Medium',
    description: 'Traditional kokum-kissed coconut curry with tender coastal prawns and steamed rice.',
  },
  {
    id: 'sf-3',
    name: 'Squid Butter Garlic',
    category: 'seafood',
    price: '[440]',
    diet: 'Seafood',
    spice: 'Mild',
    description: 'Fresh calamari rings glazed in browned butter, crushed garlic, lime, and black pepper.',
  },
  {
    id: 'sf-4',
    name: 'Bangda (Mackerel) Recheado',
    category: 'seafood',
    price: '[390]',
    diet: 'Seafood',
    spice: 'Coastal Spicy',
    description: 'Whole coastal mackerel stuffed with tangy toddy-vinegar red recheado paste.',
  },

  // Tandoor & Breads
  {
    id: 'td-1',
    name: 'Smoky Chicken Tikka',
    category: 'tandoor-breads',
    price: '[360]',
    diet: 'Non-Veg',
    spice: 'Medium',
    featured: true,
    signature: true,
    image: IMAGES.tandoor,
    description: 'Charcoal-grilled yogurt and spice-marinated skewers with mint chutney and charred lemon.',
  },
  {
    id: 'td-2',
    name: 'Paneer Achari Tikka',
    category: 'tandoor-breads',
    price: '[320]',
    diet: 'Veg',
    spice: 'Medium',
    description: 'Thick paneer cubes marinated with pickled spices and roasted in the clay oven.',
  },
  {
    id: 'td-3',
    name: 'Garlic Butter Naan',
    category: 'tandoor-breads',
    price: '[95]',
    diet: 'Veg',
    description: 'Blistered tandoori flatbread brushed with roasted garlic butter and fresh coriander.',
  },
  {
    id: 'td-4',
    name: 'Tandoori Roti / Butter Roti',
    category: 'tandoor-breads',
    price: '[45]',
    diet: 'Veg',
    description: 'Whole-wheat flatbread baked crisp against the walls of our clay oven.',
  },

  // Biryanis
  {
    id: 'br-1',
    name: 'Goan Prawn Dum Biryani',
    category: 'biryanis',
    price: '[480]',
    diet: 'Seafood',
    spice: 'Medium',
    signature: true,
    description: 'Long-grain basmati rice slow-steamed with coastal spiced prawns, saffron, and mint.',
  },
  {
    id: 'br-2',
    name: 'Chicken Hyderabadi Biryani',
    category: 'biryanis',
    price: '[370]',
    diet: 'Non-Veg',
    spice: 'Medium',
    description: 'Aromatic layered biryani served with chilled cucumber raita and mirchi salan.',
  },
  {
    id: 'br-3',
    name: 'Subz Zafrani Biryani',
    category: 'biryanis',
    price: '[300]',
    diet: 'Veg',
    spice: 'Mild',
    description: 'Seasonal garden vegetables and browned onions sealed beneath fragrant saffron rice.',
  },

  // Bar Bites
  {
    id: 'bb-1',
    name: 'Masala Peanut Chaat',
    category: 'bar-bites',
    price: '[160]',
    diet: 'Veg',
    spice: 'Medium',
    description: 'Roasted peanuts tossed with diced onion, tomato, fresh coriander, lime, and chaat spice.',
  },
  {
    id: 'bb-2',
    name: 'Crispy Calamari Rings',
    category: 'bar-bites',
    price: '[380]',
    diet: 'Seafood',
    spice: 'Mild',
    description: 'Lightly battered coastal squid rings served with house lime-chilli aioli.',
  },
  {
    id: 'bb-3',
    name: 'Pepper Garlic Fries',
    category: 'bar-bites',
    price: '[210]',
    diet: 'Veg',
    spice: 'Mild',
    description: 'Double-cooked potato fries dusted with cracked black pepper, roasted garlic, and herbs.',
  },
  {
    id: 'bb-4',
    name: 'Mini Chicken Ghee Roast Bites',
    category: 'bar-bites',
    price: '[330]',
    diet: 'Non-Veg',
    spice: 'Coastal Spicy',
    description: 'Bite-sized pieces simmered in fiery red chilli masala and clarified butter.',
  },

  // Mocktails
  {
    id: 'mk-1',
    name: 'Ruby Kokum Mint Cooler',
    category: 'mocktails',
    price: '[190]',
    diet: 'Drink',
    featured: true,
    signature: true,
    image: IMAGES.drinks,
    description: 'Chilled coastal kokum infusion brightened with crushed mint, lime juice, and sparkling fizz.',
  },
  {
    id: 'mk-2',
    name: 'Spiced Citrus Sunset',
    category: 'mocktails',
    price: '[210]',
    diet: 'Drink',
    description: 'Fresh orange and grapefruit notes layered with warm cinnamon, rosemary, and tonic.',
  },
  {
    id: 'mk-3',
    name: 'Tender Coconut Lime Spritz',
    category: 'mocktails',
    price: '[180]',
    diet: 'Drink',
    description: 'Light Goan tender coconut water shaken with kafir lime leaf and a pinch of sea salt.',
  },

  // Beverages
  {
    id: 'bv-1',
    name: 'Fresh Lime Soda (Sweet / Salted)',
    category: 'beverages',
    price: '[95]',
    diet: 'Drink',
    description: 'House classic served ice-cold with freshly squeezed local lime.',
  },
  {
    id: 'bv-2',
    name: 'Sol Kadhi (Chilled Digestive)',
    category: 'beverages',
    price: '[140]',
    diet: 'Drink',
    description: 'Refreshing coconut milk and kokum blend tempered gently with green chilli and garlic.',
  },
  {
    id: 'bv-3',
    name: 'Classic Bar Pour (Ask Server for Menu)',
    category: 'beverages',
    price: '[XXX]',
    diet: 'Drink',
    description: 'Editable placeholder for your local Goan feni, craft beers, spirits, and house cocktails (21+ only).',
  },
  {
    id: 'bv-4',
    name: 'Mineral Water / Aerated Drinks',
    category: 'beverages',
    price: '[40]',
    diet: 'Drink',
    description: 'Served chilled; prices follow editable MRP / venue rate placeholders.',
  },
];

export interface SampleReview {
  id: string;
  author: string;
  label: string;
  rating: number;
  visitType: string;
  quote: string;
}

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'rev-1',
    author: 'Sample Guest Review — A. Fernandes',
    label: 'Placeholder Testimonial',
    rating: 5,
    visitType: 'Family Dinner',
    quote:
      'Warm evening lights, genuinely welcoming staff, and the rava-fried kingfish with Goan prawn curry tasted freshly made from scratch. We stayed much longer than planned.',
  },
  {
    id: 'rev-2',
    author: 'Sample Guest Review — R. Kulkarni',
    label: 'Placeholder Testimonial',
    rating: 5,
    visitType: 'Evening Drinks',
    quote:
      'Relaxed neighborhood atmosphere with good music, quick service, and crisp bar bites. The kokum mint cooler and tandoori chicken tikka are easy favorites.',
  },
  {
    id: 'rev-3',
    author: 'Sample Guest Review — S. Mehta',
    label: 'Placeholder Testimonial',
    rating: 4,
    visitType: 'Weekend Lunch',
    quote:
      'A comfortable spot off the busy tourist strip. Generous portions, fair prices, and very helpful guidance from the team when picking local coastal dishes.',
  },
];

export type GalleryCategory = 'all' | 'dining' | 'bar' | 'exterior' | 'events';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  caption: string;
  image?: string;
  placeholderLabel?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Evening Courtyard Dining Room',
    category: 'dining',
    caption: 'Warm amber pendant lanterns, dark teak tables, and tropical breeze drifting through the louvered doors.',
    image: IMAGES.hero,
  },
  {
    id: 'gal-2',
    title: 'Backlit Bar Counter',
    category: 'bar',
    caption: 'Deep charcoal walls paired with glowing brass shelving and relaxed leather bar seating.',
    image: IMAGES.bar,
  },
  {
    id: 'gal-3',
    title: 'Verandah & Twilight Entrance',
    category: 'exterior',
    caption: 'Classic Goan terracotta-tiled roof, cream stucco facade, and glowing evening wall sconces.',
    image: IMAGES.exterior,
  },
  {
    id: 'gal-4',
    title: 'Coastal Seafood Spread',
    category: 'dining',
    caption: 'Crispy masala rava-fried kingfish and rich Goan prawn curry prepared fresh to order.',
    image: IMAGES.seafood,
  },
  {
    id: 'gal-5',
    title: 'Crafted Mocktails & Evening Pours',
    category: 'bar',
    caption: 'Ruby kokum-mint cooler and spiced citrus glass poured fresh at the walnut counter.',
    image: IMAGES.drinks,
  },
  {
    id: 'gal-6',
    title: 'Tandoor Skewers & Garlic Naan',
    category: 'dining',
    caption: 'Charcoal-roasted chicken tikka plated alongside blistered garlic butter naan and mint chutney.',
    image: IMAGES.tandoor,
  },
  {
    id: 'gal-7',
    title: 'Private Family Gatherings',
    category: 'events',
    caption: 'Editable photo slot — upload a photograph of birthday dinners, group bookings, or festive nights at Hotel Priti.',
    placeholderLabel: 'Events Photo Placeholder · Group Dining',
  },
  {
    id: 'gal-8',
    title: 'Weekend Live Evenings',
    category: 'events',
    caption: 'Editable photo slot — showcase acoustic nights, match screenings, or seasonal Goan festival menus.',
    placeholderLabel: 'Events Photo Placeholder · Evening Gatherings',
  },
];

export const PAGE_SEO: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Hotel Priti Bar & Restaurant | Goa Dining & Bar',
    description:
      'Welcome to Hotel Priti Bar & Restaurant in Goa (15.3759854, 73.8822621). Coastal seafood, Goan & Indian mains, tandoor, biryanis, mocktails, and warm hospitality.',
  },
  menu: {
    title: 'Menu & Prices (₹) | Hotel Priti Bar & Restaurant',
    description:
      'Explore starters, Goan and Indian mains, seafood, tandoor breads, biryanis, bar bites, mocktails, and beverages with editable ₹ prices.',
  },
  gallery: {
    title: 'Gallery & Owner Story | Hotel Priti Bar & Restaurant',
    description:
      'Meet the proprietor behind Hotel Priti Bar & Restaurant and explore photos of our dining room, bar counter, exterior, and events.',
  },
  about: {
    title: 'About & Guest Reviews | Hotel Priti Bar & Restaurant',
    description:
      'Read our story, hospitality values, responsible-service notice, and guest reviews. Share your experience on Google Maps.',
  },
  contact: {
    title: 'Contact, Reservations & Map | Hotel Priti Bar & Restaurant',
    description:
      'Call, WhatsApp, reserve a table, or get directions to Hotel Priti Bar & Restaurant at 15.3759854, 73.8822621 in Goa.',
  },
};
