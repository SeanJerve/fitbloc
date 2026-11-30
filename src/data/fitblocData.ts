export interface TourChapter {
  index: string;
  time: number;
  timestamp: string;
  label: string;
  detail: string;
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
};

export const TOUR_CHAPTERS: TourChapter[] = [
  { index: '01', time: 0, timestamp: '00:00', label: 'Entrance & Face ID', detail: 'Facial recognition entry for active members, no plastic cards needed.' },
  { index: '02', time: 1.4, timestamp: '00:01', label: 'Member lockers', detail: 'Complimentary numbered lockers positioned near the entrance.' },
  { index: '03', time: 2.4, timestamp: '00:02', label: 'Cardio deck', detail: 'Cardio treadmills lined along the windows with natural light.' },
  { index: '04', time: 4, timestamp: '00:04', label: 'Strength machines', detail: 'Plate-loaded and selectorized commercial resistance stations.' },
  { index: '05', time: 8.4, timestamp: '00:08', label: 'Free weights & racks', detail: 'Power racks, Olympic barbells, benches, and dumbbell racks.' },
  { index: '06', time: 19, timestamp: '00:19', label: 'Functional zone', detail: 'Plyometric boxes, kettlebells, and open conditioning floor space.' },
  { index: '07', time: 21, timestamp: '00:21', label: 'Main floor overview', detail: 'Air-conditioned main floor with open space between stations.' },
];

export const AMENITIES: AmenityItem[] = [
  { num: '01', title: 'Fully air-conditioned', desc: 'Air-conditioned training floor with ceiling fans throughout operating hours.' },
  { num: '02', title: 'Strength, cardio & functional zones', desc: 'Dedicated areas for lifting, cardio, and functional conditioning.' },
  { num: '03', title: 'Certified, professional coaches', desc: 'On-floor coaching support for form guidance and training questions.' },
  { num: '04', title: 'Free fitness assessment', desc: 'Complimentary initial fitness assessment to help you get started.' },
  { num: '05', title: 'Commercial equipment', desc: 'Well-maintained machines, racks, cable stations, and free weights.' },
  { num: '06', title: 'Group classes', desc: 'Scheduled group sessions open to Fitbloc members.' },
  { num: '07', title: 'Free locker access', desc: 'Numbered lockers included so you can keep your bag secure while training.' },
  { num: '08', title: 'Facial recognition entry', desc: 'Cardless entry for active members at the main entrance.' },
  { num: '09', title: 'Free, spacious parking', desc: 'On-site building parking right at Doña Maria Building.' },
  { num: '10', title: 'Free drinking water', desc: 'Complimentary drinking water refills available on the floor.' },
  { num: '11', title: 'Free Wi-Fi', desc: 'Floor Wi-Fi access while you log workouts or listen to music.' },
  { num: '12', title: 'Unlimited equipment access', desc: 'Open access across all strength, cardio, and functional stations.' },
];

export const FITBLOC_FAQS: FaqItem[] = [
  {
    id: 'faq-rates',
    question: 'How do I get current membership rates or day-pass options?',
    answer:
      'Tap Book Assessment or message Fitbloc directly on Facebook (facebook.com/fitblocgym), or call 0970 323 4984. The Daraga front desk replies with active monthly plans, promos, and walk-in policies.',
  },
  {
    id: 'faq-faceid',
    question: 'How does facial recognition entry work?',
    answer:
      'Once your membership is activated at the front desk on the 2nd floor of Doña Maria Building, your profile links to the biometric gate so you can enter without carrying plastic cards.',
  },
  {
    id: 'faq-showers',
    question: 'Are lockers, parking, water, and showers available on-site?',
    answer:
      'Yes to free numbered lockers, free spacious building parking, free drinking water refills, and free Wi-Fi. On-site shower rooms are not available, so bring a gym towel and change of shirt if heading out after training.',
  },
  {
    id: 'faq-hours',
    question: 'What are Fitbloc’s exact operating hours in Daraga?',
    answer:
      'Fitbloc is open from 5:00 AM to 10:00 PM Monday through Saturday, and from 10:00 AM to 10:00 PM on Sundays.',
  },
];
