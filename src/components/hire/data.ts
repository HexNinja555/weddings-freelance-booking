export type Role = 'client' | 'planner';

export interface ServicePackage {
  id: string;
  name: string;
  desc: string;
  price: number;
  popular?: boolean;
}

export interface Planner {
  id: string;
  name: string;
  avatar: string;
  cover: string;
  gallery: string[];
  location: string;
  category: string;
  specialties: string[];
  rating: number;
  reviews: number;
  startingPrice: number;
  responseTime: string;
  verified: boolean;
  instantBook: boolean;
  bio: string;
  packages: ServicePackage[];
}

export interface Review {
  id: string;
  plannerId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Booking {
  id: string;
  plannerId: string;
  plannerName: string;
  plannerAvatar: string;
  serviceName: string;
  date: string;
  time: string;
  amount: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  paymentStatus: 'testPaid' | 'pending' | 'failed';
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  time: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  plannerId: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
}

export const CATEGORIES = [
  'All',
  'Full Planning',
  'Day-of Coordination',
  'Decor & Florals',
  'Vendor Coordination',
  'Luxury Events',
];

const fAvatars = [
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767431376_eb015a5b.png',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767429257_044745cd.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767469389_d58323f5.png',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767435964_a5b25480.png',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767435208_4c35338d.png',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767434743_0686804d.jpg',
];
const mAvatars = [
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767515813_24227cf0.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767522051_be34ec18.png',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767522265_90e1d495.png',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767521775_9e0950e9.png',
];
export const WEDDING_IMGS = [
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767489284_846112fe.png',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767490835_64f03786.png',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767488777_c8eb4464.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767491992_c5fbb24e.png',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767492979_ad440625.png',
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767496547_74fe905e.png',
];
export const HERO_IMG =
  'https://d64gsuwffb70l.cloudfront.net/6a245a081f1b5c3b9cd02ebb_1780767540272_2fe1a603.jpg';

const names = [
  'Isabella Rose', 'Marcus Lane', 'Sophia Bennett', 'Daniel Cruz',
  'Olivia Hart', 'Ethan Reed', 'Ava Sinclair', 'Liam Foster',
  'Mia Caldwell', 'Grace Monroe',
];
const locations = ['New York, NY', 'Los Angeles, CA', 'Austin, TX', 'Miami, FL', 'Chicago, IL', 'Seattle, WA'];
const cats = ['Full Planning', 'Day-of Coordination', 'Decor & Florals', 'Vendor Coordination', 'Luxury Events'];
const specialtyPool = ['Boho', 'Beach', 'Garden', 'Modern', 'Vintage', 'Rustic', 'Black-tie', 'Destination', 'Intimate'];

function pkgs(base: number): ServicePackage[] {
  return [
    { id: 'p1', name: 'Day-of Coordination', desc: 'On-site management for your big day, timeline & vendor wrangling.', price: base },
    { id: 'p2', name: 'Partial Planning', desc: 'Guidance from 3 months out, vendor referrals & design help.', price: base * 2, popular: true },
    { id: 'p3', name: 'Full Wedding Planning', desc: 'End-to-end planning, design, budgeting & flawless execution.', price: base * 4 },
  ];
}

export const PLANNERS: Planner[] = names.map((name, i) => {
  const isF = i % 10 < 6;
  const avatar = isF ? fAvatars[i % fAvatars.length] : mAvatars[i % mAvatars.length];
  const base = 600 + (i % 5) * 250;
  return {
    id: `pl${i + 1}`,
    name,
    avatar,
    cover: WEDDING_IMGS[i % WEDDING_IMGS.length],
    gallery: [
      WEDDING_IMGS[i % WEDDING_IMGS.length],
      WEDDING_IMGS[(i + 1) % WEDDING_IMGS.length],
      WEDDING_IMGS[(i + 2) % WEDDING_IMGS.length],
      WEDDING_IMGS[(i + 3) % WEDDING_IMGS.length],
    ],
    location: locations[i % locations.length],
    category: cats[i % cats.length],
    specialties: [specialtyPool[i % specialtyPool.length], specialtyPool[(i + 3) % specialtyPool.length]],
    rating: +(4.5 + (i % 5) * 0.1).toFixed(1),
    reviews: 28 + i * 13,
    startingPrice: base,
    responseTime: ['within 1 hr', 'within 2 hrs', 'same day'][i % 3],
    verified: i % 4 !== 0,
    instantBook: i % 2 === 0,
    bio: `${name} is an award-winning wedding planner with over ${5 + (i % 10)} years creating unforgettable celebrations. Specializing in ${cats[i % cats.length].toLowerCase()}, ${name.split(' ')[0]} blends creativity with flawless logistics to bring your vision to life.`,
    packages: pkgs(base),
  };
});

export const REVIEWS: Review[] = [
  { id: 'r1', plannerId: 'pl1', author: 'Emma & Jake', rating: 5, comment: 'Absolutely magical! Every detail was perfect and stress-free.', date: '2 weeks ago' },
  { id: 'r2', plannerId: 'pl1', author: 'Priya S.', rating: 5, comment: 'Best decision we made. Highly recommend!', date: '1 month ago' },
  { id: 'r3', plannerId: 'pl1', author: 'Carlos M.', rating: 4, comment: 'Great communication and beautiful decor.', date: '2 months ago' },
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1', plannerId: 'pl2', plannerName: 'Marcus Lane', plannerAvatar: mAvatars[1],
    serviceName: 'Full Wedding Planning', date: 'Aug 14, 2026', time: '4:00 PM',
    amount: 3400, status: 'confirmed', paymentStatus: 'testPaid',
  },
  {
    id: 'b2', plannerId: 'pl3', plannerName: 'Sophia Bennett', plannerAvatar: fAvatars[2],
    serviceName: 'Day-of Coordination', date: 'Jun 28, 2026', time: '2:00 PM',
    amount: 1100, status: 'pending', paymentStatus: 'testPaid',
  },
];

export const PLANNER_REQUESTS: Booking[] = [
  {
    id: 'pr1', plannerId: 'me', plannerName: 'You', plannerAvatar: '',
    serviceName: 'Partial Planning', date: 'Jul 19, 2026', time: '1:00 PM',
    amount: 1700, status: 'pending', paymentStatus: 'testPaid',
  },
  {
    id: 'pr2', plannerId: 'me', plannerName: 'You', plannerAvatar: '',
    serviceName: 'Full Wedding Planning', date: 'Sep 5, 2026', time: '5:00 PM',
    amount: 3400, status: 'confirmed', paymentStatus: 'testPaid',
  },
];
