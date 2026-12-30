export const VEHICLES = [
  {
    id: 'bike',
    name: 'Bike',
    category: 'parcel',
    tagline: 'Docs, food, parcels & urgent couriers',
    badge: 'FAST',
    badgeTone: 'orange',
    image: '/veh-bike.jpg',
    emoji: '🏍️',
    capacity: 'Up to 20 kg',
    size: '40 × 40 × 40 cm',
    etaMin: 4,
    baseFare: 39,
    perKm: 11,
  },
  {
    id: 'ev',
    name: 'EV Scooter',
    category: 'parcel',
    tagline: 'Eco-friendly, budget city deliveries',
    badge: '20% OFF',
    badgeTone: 'orange',
    image: '/veh-ev.jpg',
    emoji: '🛵',
    capacity: 'Up to 20 kg',
    size: '45 × 40 × 40 cm',
    etaMin: 5,
    baseFare: 32,
    perKm: 9,
    discountPct: 20,
  },
  {
    id: 'auto',
    name: '3-Wheeler',
    category: 'truck',
    tagline: 'Appliances, cartons & shop stock',
    badge: '',
    badgeTone: 'slate',
    image: '/veh-auto.jpg',
    emoji: '🛺',
    capacity: 'Up to 500 kg',
    size: '5.5 × 4.5 × 5 ft',
    etaMin: 8,
    baseFare: 149,
    perKm: 22,
  },
  {
    id: 'truck',
    name: 'Mini-Truck',
    category: 'truck',
    tagline: 'House shifting, furniture & wholesale',
    badge: 'HEAVY',
    badgeTone: 'orange',
    image: '/veh-truck.jpg',
    emoji: '🚚',
    capacity: 'Up to 1,200 kg',
    size: '8 × 4.8 × 5 ft',
    etaMin: 12,
    baseFare: 299,
    perKm: 34,
  },
];

export const SCHEDULE_OPTIONS = [
  { id: 'now', label: 'Now', sub: 'Pickup in 4–10 min' },
  { id: '30m', label: 'In 30 mins', sub: 'Express slot' },
  { id: 'evening', label: 'Today, 6 PM', sub: 'Evening pickup' },
  { id: 'tomorrow', label: 'Tomorrow, 9 AM', sub: 'Scheduled slot' },
];

export const PARCEL_TYPES = [
  { id: 'docs', label: 'Documents', emoji: '📄', desc: 'Files, envelopes, cards' },
  { id: 'food', label: 'Food / Tiffin', emoji: '🍱', desc: 'Meals, cakes, boxes' },
  { id: 'clothes', label: 'Clothes & Bags', emoji: '🛍️', desc: 'Laundry, retail, luggage' },
  { id: 'tech', label: 'Electronics', emoji: '💻', desc: 'Gadgets, keys, spares' },
  { id: 'stock', label: 'Shop Stock', emoji: '📦', desc: 'Wholesale cartons' },
  { id: 'shift', label: 'Furniture', emoji: '🛋️', desc: 'Home & office shifting' },
];

export const CITY_LOCATIONS = [
  { id: 'loc1', name: 'Sainik Farm, New Delhi', detail: 'Block B, Sainik Farm, New Delhi', x: 52, y: 74 },
  { id: 'loc2', name: 'Okhla Industrial Area', detail: 'Phase 3, Near Metro Station, New Delhi', x: 74, y: 62 },
  { id: 'loc3', name: 'Saket Select Citywalk', detail: 'Press Enclave Marg, South Delhi', x: 42, y: 66 },
  { id: 'loc4', name: 'Connaught Place', detail: 'Inner Circle, Central Delhi', x: 48, y: 30 },
  { id: 'loc5', name: 'Nehru Place Hub', detail: 'IT Market, South-East Delhi', x: 66, y: 52 },
  { id: 'loc6', name: 'CyberHub, Gurugram', detail: 'DLF Phase 2, Gurugram', x: 20, y: 76 },
  { id: 'loc7', name: 'Noida Sector 18', detail: 'Atta Market Metro, Noida', x: 86, y: 44 },
  { id: 'loc8', name: 'IGI Airport Cargo', detail: 'Terminal 3 Cargo Complex, New Delhi', x: 22, y: 42 },
];

export const SAVED_ADDRESSES = [
  {
    id: 'addr-home',
    label: 'Home',
    title: 'Home',
    detail: 'Block B, Sainik Farm, New Delhi',
    short: 'Sainik Farm, New Delhi',
    icon: 'home',
  },
  {
    id: 'addr-recent',
    label: 'Recent',
    title: 'Okhla Industrial Area',
    detail: 'Phase 3, Near Metro Station, New Delhi',
    short: 'Okhla Industrial Area',
    icon: 'clock',
  },
  {
    id: 'addr-work',
    label: 'Office',
    title: 'Nehru Place Hub',
    detail: 'Tower 4, IT Market, New Delhi',
    short: 'Nehru Place Hub',
    icon: 'work',
  },
];

export const DRIVERS = [
  { name: 'Rohan Sharma', rating: 4.9, trips: '2,140', plate: 'DL 03 MQ 4821', phone: '+91 98450 22109' },
  { name: 'Arjun Yadav', rating: 4.8, trips: '1,685', plate: 'DL 01 ER 9074', phone: '+91 98801 44512' },
  { name: 'Vikram Patel', rating: 4.9, trips: '3,020', plate: 'HR 26 LP 3319', phone: '+91 97412 66308' },
  { name: 'Sandeep Verma', rating: 5.0, trips: '980', plate: 'DL 05 AB 7742', phone: '+91 99004 11890' },
];

export const PROMO_CODES = {
  FIRST20: { code: 'FIRST20', label: 'Flat 20% OFF on your first delivery', pct: 20, max: 120 },
  FAST50: { code: 'FAST50', label: '₹50 OFF on Bike & EV deliveries', flat: 50 },
  TRUCK150: { code: 'TRUCK150', label: '₹150 OFF on 3-Wheeler & Mini-Truck', flat: 150 },
};

export const PROMO_BANNERS = [
  {
    id: 'b1',
    title: 'Send parcels across\ncity in 30 mins!',
    subtitle: 'Flat 20% OFF on your first delivery',
    cta: 'Book now',
    vehicleId: 'bike',
    mode: 'parcel',
    code: 'FIRST20',
    image: '/promo-bike-boxes.jpg',
  },
  {
    id: 'b2',
    title: 'Mini-Trucks for\nheavy shifting!',
    subtitle: 'Save ₹150 with code TRUCK150',
    cta: 'Book truck',
    vehicleId: 'truck',
    mode: 'truck',
    code: 'TRUCK150',
    image: '/promo-bike-boxes.jpg',
  },
];

export const DEFAULT_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Flat 20% OFF unlocked!',
    body: 'Use code FIRST20 on your first Bike or EV Scooter parcel delivery.',
    time: 'Just now',
    unread: true,
    tone: 'orange',
  },
  {
    id: 'n2',
    title: 'Live OTP Safety Enabled',
    body: 'Every pickup and drop is verified with a 4-digit OTP for zero-risk delivery.',
    time: '2h ago',
    unread: true,
    tone: 'dark',
  },
  {
    id: 'n3',
    title: 'Mini-Trucks now available',
    body: 'Shift furniture, appliances or wholesale cartons up to 1,200 kg.',
    time: 'Yesterday',
    unread: false,
    tone: 'slate',
  },
];

export function calcDistanceKm(fromLoc, toLoc) {
  if (!fromLoc || !toLoc || fromLoc.id === toLoc.id) return 4.2;
  const dx = fromLoc.x - toLoc.x;
  const dy = fromLoc.y - toLoc.y;
  return Math.max(2.0, Math.round(Math.sqrt(dx * dx + dy * dy) * 0.28 * 10) / 10);
}
