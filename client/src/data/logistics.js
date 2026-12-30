export const PARCEL_VEHICLES = [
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
    capacity: 'Up to 1,000 kg',
    size: '7 × 4.8 × 5 ft',
    etaMin: 12,
    baseFare: 299,
    perKm: 34,
  },
];

export const TRUCK_VEHICLES = [
  PARCEL_VEHICLES[2], // 3-Wheeler (500 kg)
  {
    ...PARCEL_VEHICLES[3],
    name: 'Mini-Truck',
    badge: 'POPULAR',
  },
  {
    id: 'pickup',
    name: 'Pickup 8ft',
    category: 'truck',
    tagline: 'Open-bed utility truck for construction & bulky loads',
    badge: 'HEAVY',
    badgeTone: 'orange',
    image: '/veh-pickup.jpg',
    emoji: '🛻',
    capacity: 'Up to 1,500 kg',
    size: '8 × 5.2 × 5 ft',
    etaMin: 14,
    baseFare: 449,
    perKm: 42,
  },
  {
    id: 'container',
    name: 'Container',
    category: 'truck',
    tagline: 'Weather-proof 14ft truck for full shifting & B2B cargo',
    badge: 'PRO',
    badgeTone: 'orange',
    image: '/veh-container.jpg',
    emoji: '🚛',
    capacity: 'Up to 3,500 kg',
    size: '14 × 6 × 6.5 ft',
    etaMin: 20,
    baseFare: 899,
    perKm: 58,
  },
];

export const VEHICLES = [
  PARCEL_VEHICLES[0],
  PARCEL_VEHICLES[1],
  PARCEL_VEHICLES[2],
  PARCEL_VEHICLES[3],
  TRUCK_VEHICLES[2],
  TRUCK_VEHICLES[3],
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

export const DROP_SUGGESTIONS = [
  {
    id: 'ds1',
    title: 'Connaught Place, Block A',
    detail: 'Rajiv Chowk Metro Gate 2, New Delhi',
    km: '14.2 km',
    estKm: 14.2,
    city: 'local',
    coords: { lat: 28.6315, lng: 77.2167 },
  },
  {
    id: 'ds2',
    title: 'Okhla Industrial Area Phase 3',
    detail: 'Plot 42, Near NSIC Metro Station, New Delhi',
    km: '8.5 km',
    estKm: 8.5,
    city: 'local',
    coords: { lat: 28.5504, lng: 77.2683 },
  },
  {
    id: 'ds3',
    title: 'Select CITYWALK Mall',
    detail: 'A-3, Saket District Centre, New Delhi',
    km: '6.1 km',
    estKm: 6.1,
    city: 'local',
    coords: { lat: 28.5284, lng: 77.2194 },
  },
  {
    id: 'ds4',
    title: 'Lajpat Nagar Central Market',
    detail: 'Ring Road, Block J, Lajpat Nagar II, New Delhi',
    km: '11.4 km',
    estKm: 11.4,
    city: 'local',
    coords: { lat: 28.5677, lng: 77.2433 },
  },
  {
    id: 'ds5',
    title: 'Nehru Place IT Hub',
    detail: 'Tower 4, Commercial Complex, New Delhi',
    km: '7.8 km',
    estKm: 7.8,
    city: 'local',
    coords: { lat: 28.5494, lng: 77.2519 },
  },
  {
    id: 'ds6',
    title: 'CyberHub, DLF Phase 2',
    detail: 'NH-8, Gurugram, Haryana',
    km: '24.5 km',
    estKm: 24.5,
    city: 'intercity',
    coords: { lat: 28.495, lng: 77.0895 },
  },
  {
    id: 'ds7',
    title: 'Noida Sector 18 Market',
    detail: 'Atta Market Metro Station, Noida, UP',
    km: '21.8 km',
    estKm: 21.8,
    city: 'intercity',
    coords: { lat: 28.5708, lng: 77.3261 },
  },
  {
    id: 'ds8',
    title: 'Faridabad Industrial Hub',
    detail: 'Sector 24, Mathura Road, Faridabad',
    km: '28.4 km',
    estKm: 28.4,
    city: 'intercity',
    coords: { lat: 28.3688, lng: 77.3198 },
  },
  {
    id: 'ds9',
    title: 'IGI Airport Cargo Terminal',
    detail: 'Terminal 3 Cargo Complex, New Delhi',
    km: '19.6 km',
    estKm: 19.6,
    city: 'intercity',
    coords: { lat: 28.5562, lng: 77.1 },
  },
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
  EV30: { code: 'EV30', label: '₹30 OFF on EV Scooter deliveries', flat: 30 },
  FAST50: { code: 'FAST50', label: '₹50 OFF on Bike & EV deliveries', flat: 50 },
  AUTO100: { code: 'AUTO100', label: '₹100 OFF on 3-Wheeler Cargo', flat: 100 },
  TRUCK150: { code: 'TRUCK150', label: '₹150 OFF on Mini-Truck bookings', flat: 150 },
};

export const PROMO_BANNERS = [
  {
    id: 'b1',
    eyebrow: 'BIKE COURIER',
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
    eyebrow: 'EV SCOOTER',
    title: 'Eco-friendly EV\ncourier rides!',
    subtitle: 'Save ₹30 · Zero emission city drop',
    cta: 'Try EV now',
    vehicleId: 'ev',
    mode: 'parcel',
    code: 'EV30',
    image: '/promo-ev-boxes.jpg',
  },
  {
    id: 'b3',
    eyebrow: '3-WHEELER CARGO',
    title: 'Move cartons &\nshop stock fast!',
    subtitle: 'Up to 500 kg · Code AUTO100',
    cta: 'Book auto',
    vehicleId: 'auto',
    mode: 'truck',
    code: 'AUTO100',
    image: '/promo-auto-cargo.jpg',
  },
  {
    id: 'b4',
    eyebrow: 'MINI-TRUCK',
    title: 'Shift homes &\nheavy loads easily!',
    subtitle: 'Up to 1,200 kg · Save ₹150',
    cta: 'Book truck',
    vehicleId: 'truck',
    mode: 'truck',
    code: 'TRUCK150',
    image: '/promo-truck-cargo.jpg',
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
