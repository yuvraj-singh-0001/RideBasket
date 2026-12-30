export const CITY_LOCATIONS = [
  { id: 'loc1', name: 'Indiranagar 100ft Rd', area: 'East Hub · 10 min', x: 64, y: 42 },
  { id: 'loc2', name: 'MG Road Metro', area: 'Central · 8 min', x: 46, y: 40 },
  { id: 'loc3', name: 'Koramangala 4th Block', area: 'South Hub · 9 min', x: 58, y: 68 },
  { id: 'loc4', name: 'HSR Layout Sector 2', area: 'South-East · 11 min', x: 74, y: 78 },
  { id: 'loc5', name: 'Tech Park Outer Ring', area: 'Business Zone · 12 min', x: 84, y: 54 },
  { id: 'loc6', name: 'Central Railway Station', area: 'West Terminal · 14 min', x: 22, y: 46 },
  { id: 'loc7', name: 'Orion City Mall', area: 'North-West · 12 min', x: 28, y: 24 },
  { id: 'loc8', name: 'International Airport T2', area: 'Expressway · 38 min', x: 66, y: 14 },
];

export const SAVED_ADDRESSES = [
  {
    id: 'addr-home',
    label: 'Home',
    title: 'Flat 402, Emerald Heights',
    detail: 'Indiranagar 100ft Rd, Bengaluru',
    eta: '9 mins',
    tag: 'home',
  },
  {
    id: 'addr-work',
    label: 'Work',
    title: 'Tower B, Level 6, Orbit Park',
    detail: 'Tech Park Outer Ring, Bengaluru',
    eta: '12 mins',
    tag: 'work',
  },
  {
    id: 'addr-gym',
    label: 'Studio',
    title: 'Pulse Loft, 80ft Road',
    detail: 'Koramangala 4th Block, Bengaluru',
    eta: '10 mins',
    tag: 'other',
  },
];

export const RIDE_OPTIONS = [
  {
    id: 'bike',
    name: 'RB Bike',
    tagline: 'Fastest through traffic',
    seats: 1,
    etaMin: 2,
    baseFare: 22,
    perKm: 9,
    emoji: '🛵',
    badge: 'Fastest',
    color: 'emerald',
  },
  {
    id: 'auto',
    name: 'RB Auto',
    tagline: 'No haggling, doorstep pickup',
    seats: 3,
    etaMin: 4,
    baseFare: 35,
    perKm: 13,
    emoji: '🛺',
    badge: 'Popular',
    color: 'amber',
  },
  {
    id: 'mini',
    name: 'RB Mini AC',
    tagline: 'Comfy hatchbacks for city trips',
    seats: 4,
    etaMin: 5,
    baseFare: 58,
    perKm: 16,
    emoji: '🚗',
    badge: 'Best Value',
    color: 'sky',
  },
  {
    id: 'prime',
    name: 'RB Prime SUV',
    tagline: 'Spacious XL ride for groups & bags',
    seats: 6,
    etaMin: 7,
    baseFare: 95,
    perKm: 23,
    emoji: '🚙',
    badge: 'Spacious',
    color: 'slate',
  },
];

export const DRIVERS = [
  { name: 'Rohan Sharma', rating: 4.9, trips: '2,140', plate: 'KA 03 MQ 4821', phone: '+91 98450 22109' },
  { name: 'Arjun Nair', rating: 4.8, trips: '1,685', plate: 'KA 01 ER 9074', phone: '+91 98801 44512' },
  { name: 'Vikram Patel', rating: 4.9, trips: '3,020', plate: 'KA 05 LP 3319', phone: '+91 97412 66308' },
  { name: 'Meera Iyer', rating: 5.0, trips: '980', plate: 'KA 51 AB 7742', phone: '+91 99004 11890' },
];

export const PARCEL_TYPES = [
  { id: 'docs', label: 'Documents', emoji: '📄', desc: 'Files, cards, contracts' },
  { id: 'food', label: 'Food Box', emoji: '🍱', desc: 'Home-cooked tiffin & cakes' },
  { id: 'keys', label: 'Keys & Tech', emoji: '🔑', desc: 'Keys, chargers, gadgets' },
  { id: 'gift', label: 'Gift / Package', emoji: '🎁', desc: 'Boxes, clothes, flowers' },
];

export const PARCEL_SIZES = [
  { id: 'small', label: 'Small (up to 2 kg)', fee: 0, dim: 'Fits in backpack' },
  { id: 'medium', label: 'Medium (2–7 kg)', fee: 35, dim: 'Shoebox size' },
  { id: 'large', label: 'Large (7–15 kg)', fee: 85, dim: 'Carry bag / crate' },
];

export function calcDistanceKm(fromLoc, toLoc) {
  if (!fromLoc || !toLoc || fromLoc.id === toLoc.id) return 2.4;
  const dx = fromLoc.x - toLoc.x;
  const dy = fromLoc.y - toLoc.y;
  const km = Math.sqrt(dx * dx + dy * dy) * 0.24;
  return Math.max(1.8, Math.round(km * 10) / 10);
}
