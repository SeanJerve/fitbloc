export interface TourChapter {
  index: string;
  time: number;
  timestamp: string;
  label: string;
  detail: string;
}

export interface EquipmentSpace {
  id: string;
  zone: 'strength' | 'machines' | 'conditioning' | 'facility';
  zoneLabel: string;
  title: string;
  desc: string;
  img: string;
  alt: string;
}

export interface FloorDeckZone {
  id: string;
  code: string;
  title: string;
  detail: string;
  img: string;
  alt: string;
}

export interface AmenityItem {
  num: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProposalTier {
  id: 1 | 2 | 3;
  badge: string;
  name: string;
  pricePhp: number;
  timeline: string;
  subtitle: string;
  recommended?: boolean;
  deliverables: string[];
}

export interface GuestPassRecord {
  passId: string;
  memberName: string;
  maskedPhone: string;
  goal: string;
  visitTime: string;
  tier: string;
  verifiedGcashRef?: string;
  createdAt: string;
}

export interface TurnstileLogEntry {
  id: string;
  time: string;
  passId: string;
  memberMasked: string;
  accessType: string;
  verification: string;
  status: 'GRANTED';
}

export const FITBLOC_CONTACT = {
  brand: 'Fitbloc Gym',
  slogan: 'Redefine fitness. Redefine yourself.',
  address: '2/F Doña Maria Bldg., Brgy. Tagas, Daraga, 4501 Albay',
  shortAddress: '2/F Doña Maria Bldg., Brgy. Tagas, Daraga',
  phoneDisplay: '0970 323 4984',
  phoneHref: 'tel:+639703234984',
  email: 'fitblocgym@gmail.com',
  mapsUrl: 'https://maps.app.goo.gl/zxC4f1tZbUUok9Rk6',
  mapsEmbed:
    'https://www.google.com/maps?q=Fitbloc+Gym,+Do%C3%B1a+Maria+Bldg.,+Tagas,+Daraga,+Albay&z=16&output=embed',
  facebook: 'https://www.facebook.com/fitblocgym',
  instagram: 'https://www.instagram.com/fitblocgym/',
  messenger: 'https://m.me/fitblocgym',
};

export const MARQUEE_ITEMS = [
  'Face ID Biometric Entry',
  'Fully Air-Conditioned Floor',
  'Mon–Sat 5:00 AM – 10:00 PM',
  '5.0 Google Rating (33 Reviews)',
  '12 Included Member Amenities',
  '2/F Doña Maria Bldg., Tagas, Daraga',
  'Free Lockers, Parking & Water',
  'Complimentary First Fitness Assessment',
];

export const TOUR_CHAPTERS: TourChapter[] = [
  { index: '01', time: 0, timestamp: '00:00', label: 'Entrance & Face ID', detail: 'Biometric entry gate — zero membership cards, zero front-desk bottleneck.' },
  { index: '02', time: 1.4, timestamp: '00:01', label: 'Member lockers', detail: 'Complimentary numbered lockers positioned cleanly by the entry zone.' },
  { index: '03', time: 2.4, timestamp: '00:02', label: 'Cardio deck', detail: 'Commercial treadmills lined along the windows overlooking Brgy. Tagas.' },
  { index: '04', time: 4, timestamp: '00:04', label: 'Strength machines', detail: 'Plate-loaded and selectorized commercial resistance stations.' },
  { index: '05', time: 8.4, timestamp: '00:08', label: 'Free weights & racks', detail: 'Heavy-duty power racks, Olympic barbells, benches, and full dumbbell run.' },
  { index: '06', time: 19, timestamp: '00:19', label: 'Functional zone', detail: 'Plyometric boxes, kettlebell racks, and open athletic conditioning space.' },
  { index: '07', time: 21, timestamp: '00:21', label: 'Main floor overview', detail: 'Spacious, fully air-conditioned training lanes built for peak hours.' },
];

export const FLOOR_DECK_ZONES: FloorDeckZone[] = [
  {
    id: 'main-floor',
    code: '01 / MAIN FLOOR',
    title: 'Air-Conditioned Commercial Floor',
    detail: 'Wide, organized training aisles engineered so Daraga lifters train cleanly even during 5 PM–8 PM rush hours.',
    img: '/assets/img/wide3.webp',
    alt: 'Fitbloc Gym Daraga main training floor',
  },
  {
    id: 'iron-racks',
    code: '02 / IRON & RACKS',
    title: 'Heavy Strength & Free Weights',
    detail: 'Commercial power racks, adjustable benches, Olympic barbells, and full dumbbell progression.',
    img: '/assets/img/rack.webp',
    alt: 'Power racks and benches inside Fitbloc Gym',
  },
  {
    id: 'cardio-deck',
    code: '03 / CARDIO DECK',
    title: 'Window-Facing Treadmills',
    detail: 'Commercial treadmills lined beside natural light in cool air-conditioning with free member Wi-Fi.',
    img: '/assets/img/treadmills.webp',
    alt: 'Commercial treadmills by the window at Fitbloc Gym',
  },
  {
    id: 'functional',
    code: '04 / CONDITIONING',
    title: 'Functional & Plyo Area',
    detail: 'Plyometric boxes, cast-iron kettlebells, and open turf lanes for metcons, mobility, and group classes.',
    img: '/assets/img/functional.webp',
    alt: 'Functional training zone with plyometric boxes',
  },
  {
    id: 'access-lockers',
    code: '05 / ACCESS',
    title: 'Face ID & Free Lockers',
    detail: 'Walk straight onto the floor with facial recognition entry, free lockers, free water, and spacious building parking.',
    img: '/assets/img/lockers.webp',
    alt: 'Complimentary numbered member lockers at Fitbloc Gym',
  },
];

export const EQUIPMENT_SPACES: EquipmentSpace[] = [
  { id: 'rack', zone: 'strength', zoneLabel: 'Strength', title: 'Power racks & benches', desc: 'Heavy-duty racks, benches, and Olympic barbells.', img: '/assets/img/rack.webp', alt: 'Power rack with bench inside Fitbloc Gym' },
  { id: 'dumbbells', zone: 'strength', zoneLabel: 'Strength', title: 'Dumbbell bay', desc: 'Full commercial dumbbell run with dedicated lifting lanes.', img: '/assets/img/dumbbells.webp', alt: 'Full commercial dumbbell rack' },
  { id: 'legpress', zone: 'machines', zoneLabel: 'Machines', title: 'Plate-loaded lower body', desc: 'Smooth resistance curves built for heavy progression.', img: '/assets/img/legpress.webp', alt: 'Plate-loaded leg press machine' },
  { id: 'cable', zone: 'machines', zoneLabel: 'Machines', title: 'Cable towers', desc: 'Independent stacks and attachments for every angle.', img: '/assets/img/cable.webp', alt: 'Multi-angle cable station at Fitbloc Gym' },
  { id: 'press', zone: 'machines', zoneLabel: 'Machines', title: 'Upper-body press line', desc: 'Controlled convergence paths for safe solo training.', img: '/assets/img/press.webp', alt: 'Commercial press machine' },
  { id: 'treadmills', zone: 'conditioning', zoneLabel: 'Conditioning', title: 'Window cardio deck', desc: 'Commercial treadmills in cool air-conditioned comfort.', img: '/assets/img/treadmills.webp', alt: 'Treadmills along the window' },
  { id: 'functional', zone: 'conditioning', zoneLabel: 'Conditioning', title: 'Functional & plyo area', desc: 'Open floor for mobility, sleds, and plyometric blocks.', img: '/assets/img/functional.webp', alt: 'Functional training area with plyometric boxes' },
  { id: 'kettlebells', zone: 'strength', zoneLabel: 'Strength', title: 'Chrome dumbbell tower', desc: 'Sculpted steel rack for precision warm-ups and accessory lifts.', img: '/assets/img/kettlebells.webp', alt: 'Curved chrome dumbbell rack at Fitbloc Gym' },
  { id: 'lockers', zone: 'facility', zoneLabel: 'Facility', title: 'Complimentary lockers', desc: 'Free numbered storage included for every active member.', img: '/assets/img/lockers.webp', alt: 'Complimentary numbered member lockers' },
];

export const AMENITIES: AmenityItem[] = [
  { num: '01', title: 'Fully air-conditioned', desc: 'Consistent, cool floor temperature from 5 AM to 10 PM.' },
  { num: '02', title: 'Strength, cardio & functional zones', desc: 'Dedicated zones for lifting, conditioning, and mobility.' },
  { num: '03', title: 'Certified, professional coaches', desc: 'Floor guidance when you need technique checks or programming.' },
  { num: '04', title: 'Free fitness assessment', desc: 'Start with a real coach baseline on your very first visit.' },
  { num: '05', title: 'Premium commercial equipment', desc: 'Gym-grade machines, racks, cable stations, and free weights.' },
  { num: '06', title: 'Group classes*', desc: 'Train alongside Daraga’s community and stay consistent.' },
  { num: '07', title: 'Free locker access', desc: 'Keep your bag and essentials secure while you train.' },
  { num: '08', title: 'Facial recognition entry', desc: 'Walk straight onto the floor with zero plastic cards.' },
  { num: '09', title: 'Free, spacious parking', desc: 'Convenient on-site parking right at Doña Maria Building.' },
  { num: '10', title: 'Free drinking water', desc: 'Refill your bottle between sets at zero extra cost.' },
  { num: '11', title: 'Free Wi-Fi', desc: 'Log workouts, stream playlists, and track progression.' },
  { num: '12', title: 'Unlimited equipment access', desc: 'Full floor access across every station on every visit.' },
];

export const FITBLOC_FAQS: FaqItem[] = [
  {
    id: 'faq-rates',
    question: 'How do I get current membership rates or day-pass options?',
    answer:
      'Tap Book Free Assessment or message Fitbloc directly on Messenger (m.me/fitblocgym), or call 0970 323 4984. Our Daraga front desk replies with active monthly plans, promos, and transient pass policies.',
  },
  {
    id: 'faq-faceid',
    question: 'How does facial recognition entry work?',
    answer:
      'Once your membership is activated at the front desk on the 2nd floor of Doña Maria Building, your profile links to the biometric gate so you walk straight in without carrying membership cards.',
  },
  {
    id: 'faq-showers',
    question: 'Are lockers, parking, water, and showers available on-site?',
    answer:
      'Yes to free numbered lockers, free spacious building parking, free drinking water refills, and free Wi-Fi. For full transparency: on-site shower rooms are not available, so bring a gym towel and change of shirt if heading out after training.',
  },
  {
    id: 'faq-hours',
    question: 'What are Fitbloc’s exact operating hours in Daraga?',
    answer:
      'We open early at 5:00 AM and close at 10:00 PM from Monday through Saturday. On Sundays, doors are open from 10:00 AM to 10:00 PM.',
  },
];

export const PROPOSAL_TIERS: ProposalTier[] = [
  {
    id: 1,
    badge: 'Tier 1 · 3 to 5 Days',
    name: 'Flagship Website & Local SEO',
    pricePhp: 15000,
    timeline: '3–5 Days',
    subtitle: 'One-time build · ₱0/month edge hosting on Vercel',
    deliverables: [
      'Complete React + TypeScript obsidian flagship website (live interactive preview ready)',
      'GSAP ScrollTrigger & Lenis smooth-scroll motion system across desktop and mobile',
      'Autoplaying 28-second chaptered floor walkthrough with live verified Google Maps reviews',
      'Full-width pointer-reactive facility gallery with frosted lightbox viewer',
      'Direct 1-tap Messenger booking funnel, 12-hour live PHT schedule, and monochrome map',
      'ExerciseGym JSON-LD Schema.org, robots.txt, sitemap.xml & /llms.txt AI search manifest',
    ],
  },
  {
    id: 2,
    badge: 'Tier 2 · Recommended',
    name: 'Dynamic Pass Engine & Member Portal',
    pricePhp: 35000,
    timeline: '7–10 Days',
    subtitle: '7–10 Days · 50% down, 50% upon verified live launch',
    recommended: true,
    deliverables: [
      'Everything in Tier 1 Flagship Website & Local SEO',
      'Member & Digital Pass Portal synced to website assessment inquiries',
      'GCash & Maya QR payment reference verification workflow',
      'Automated Messenger pre-filled receipt & pass generator with RA 10173 PII masking',
      'Official Monthly / Student / Walk-In rate matrix & active promo slots',
      '30 days complimentary post-launch updates and technical support',
    ],
  },
  {
    id: 3,
    badge: 'Tier 3 · 12 to 14 Days',
    name: 'Facility & Reception Operations Suite',
    pricePhp: 65000,
    timeline: '12–14 Days',
    subtitle: 'Full-stack operations · Supabase PostgreSQL RLS + RA 10173',
    deliverables: [
      'Everything in Tier 1 and Tier 2',
      'Staff Reception & Turnstile Console with live pass lookup and check-in log',
      'Real-time gym floor occupancy and peak-hour capacity indicator',
      'RA 10173 encrypted member database with PostgreSQL Row-Level Security',
      'Certified coach and personal training slot booking with renewal reminders',
      'On-site staff walkthrough at 2/F Doña Maria Building + 30-day warranty',
    ],
  },
];

export const INITIAL_TURNSTILE_LOGS: TurnstileLogEntry[] = [
  { id: 'log-1', time: '06:12:04', passId: 'FB-2026-8942', memberMasked: 'J*** R******', accessType: 'Monthly Unlimited', verification: 'Facial Recognition', status: 'GRANTED' },
  { id: 'log-2', time: '06:28:41', passId: 'FB-2026-8930', memberMasked: 'M*** B******', accessType: 'Free Assessment', verification: 'Website Messenger', status: 'GRANTED' },
  { id: 'log-3', time: '07:05:19', passId: 'FB-2026-8919', memberMasked: 'A*** C*******', accessType: 'Monthly Unlimited', verification: 'Facial Recognition', status: 'GRANTED' },
];
