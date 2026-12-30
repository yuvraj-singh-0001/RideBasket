import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronRight,
  Clock,
  Home as HomeIcon,
  Navigation,
  PackageCheck,
  Radio,
  Search,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import {
  CITY_LOCATIONS,
  PARCEL_VEHICLES,
  SCHEDULE_OPTIONS,
  TRUCK_VEHICLES,
  VEHICLES,
  calcDistanceKm,
} from '../data/logistics';
import { useApp } from '../context/AppContext';
import RouteMap from '../components/RouteMap';
import PromoCarousel from '../components/PromoCarousel';

export default function HomeView() {
  const {
    serviceMode,
    setServiceMode,
    scheduleSlot,
    setScheduleSlot,
    activeAddress,
    addresses,
    orders,
    openBooking,
    navigateTo,
    setIsLocationOpen,
  } = useApp();

  const [whereQuery, setWhereQuery] = useState('');
  const [showSchedule, setShowSchedule] = useState(false);

  // Desktop quick fare calculator state
  const [dropId, setDropId] = useState(CITY_LOCATIONS[1].id);
  const pickupLoc = CITY_LOCATIONS[0];
  const dropLoc = CITY_LOCATIONS.find((l) => l.id === dropId) || CITY_LOCATIONS[1];
  const estKm = calcDistanceKm(pickupLoc, dropLoc);

  const activeOrder = orders.find((o) => o.status === 'active');
  const currentSchedule =
    SCHEDULE_OPTIONS.find((s) => s.id === scheduleSlot) || SCHEDULE_OPTIONS[0];
  const visibleVehicles = serviceMode === 'truck' ? TRUCK_VEHICLES : PARCEL_VEHICLES;

  const handleWhereSubmit = (e) => {
    e.preventDefault();
    openBooking({
      mode: serviceMode,
      vehicleId: serviceMode === 'truck' ? 'truck' : 'bike',
      dropText: whereQuery.trim(),
    });
  };

  return (
    <div className="space-y-4 pb-8 lg:space-y-12 lg:pb-0">
      {/* ================= MOBILE NATIVE PARCEL APP (< lg) ================= */}
      <div className="lg:hidden">
        {/* 2-Tab Service Switcher: Send Parcel | Book Truck (Exact Mockup!) */}
        <div className="grid grid-cols-2 border-b border-slate-200/80 bg-white">
          <button
            type="button"
            onClick={() => setServiceMode('parcel')}
            className={`relative flex items-center justify-center gap-2 py-3.5 text-[14px] font-extrabold transition-colors ${
              serviceMode === 'parcel' ? 'text-slate-950' : 'text-slate-400'
            }`}
          >
            <img
              src="/veh-ev.jpg"
              alt=""
              className={`h-6 w-6 object-contain mix-blend-multiply transition-opacity ${
                serviceMode === 'parcel' ? 'opacity-100' : 'opacity-60'
              }`}
            />
            <span>Send Parcel</span>
            {serviceMode === 'parcel' && (
              <span className="absolute right-0 bottom-0 left-0 h-[3px] rounded-t-full bg-[#FF5613]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setServiceMode('truck')}
            className={`relative flex items-center justify-center gap-2 py-3.5 text-[14px] font-extrabold transition-colors ${
              serviceMode === 'truck' ? 'text-slate-950' : 'text-slate-400'
            }`}
          >
            <img
              src="/veh-truck.jpg"
              alt=""
              className={`h-6 w-6 object-contain mix-blend-multiply transition-opacity ${
                serviceMode === 'truck' ? 'opacity-100' : 'opacity-60'
              }`}
            />
            <span>Book Truck</span>
            {serviceMode === 'truck' && (
              <span className="absolute right-0 bottom-0 left-0 h-[3px] rounded-t-full bg-[#FF5613]" />
            )}
          </button>
        </div>

        <div className="space-y-4 px-4 pt-4">
          {/* Active Delivery Live Pill */}
          {activeOrder && (
            <button
              type="button"
              onClick={() => navigateTo('orders')}
              className="tap-scale flex w-full items-center justify-between gap-3 rounded-2xl bg-[#110e0c] px-4 py-3 text-left text-white shadow-md"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1">
                  <img
                    src={activeOrder.vehicleImage || '/veh-bike.jpg'}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FF5613]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF5613] animate-pulse" />
                    Live · OTP {activeOrder.otp}
                  </div>
                  <p className="truncate text-sm font-bold">{activeOrder.title}</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-orange-400" />
            </button>
          )}

          {/* Search Pill + Schedule Dropdown -> opens "Plan Your Delivery" screen! */}
          <div className="relative">
            <div className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-[#f4f5f7] py-1.5 pl-4 pr-1.5 shadow-[0_4px_14px_rgba(15,23,42,0.04)]">
              <button
                type="button"
                onClick={() => navigateTo('plan')}
                className="flex min-w-0 flex-1 items-center gap-2.5 py-2 text-left"
              >
                <Search className="h-4.5 w-4.5 shrink-0 text-slate-600" />
                <span className="truncate text-[14px] font-semibold text-slate-500">
                  {whereQuery.trim()
                    ? whereQuery
                    : serviceMode === 'truck'
                    ? 'Where to move goods?'
                    : 'Where to deliver?'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setShowSchedule((v) => !v)}
                className="tap-scale inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-3 py-2 text-xs font-extrabold text-slate-800 shadow-xs"
              >
                <Calendar className="h-3.5 w-3.5 text-slate-700" />
                <span>{currentSchedule.label === 'Now' ? 'Schedule' : currentSchedule.label}</span>
                <ChevronDown className="h-3 w-3 text-slate-500" />
              </button>
            </div>

            {showSchedule && (
              <div className="animate-pop-in absolute top-full right-0 z-30 mt-2 w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
                {SCHEDULE_OPTIONS.map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => {
                      setScheduleSlot(slot.id);
                      setShowSchedule(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                      scheduleSlot === slot.id
                        ? 'bg-orange-50 font-extrabold text-[#FF5613]'
                        : 'font-semibold text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{slot.label}</span>
                    <span className="text-[10px] text-slate-400">{slot.sub}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Saved & Recent Address Card (Exact Mockup!) */}
          <div className="divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
            {addresses.slice(0, 2).map((addr, idx) => (
              <button
                key={addr.id}
                type="button"
                onClick={() =>
                  openBooking({
                    mode: serviceMode,
                    vehicleId: serviceMode === 'truck' ? 'truck' : 'bike',
                    dropText: addr.detail,
                  })
                }
                className="tap-scale flex w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-slate-50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                  {idx === 0 ? (
                    <HomeIcon className="h-4.5 w-4.5 fill-slate-700 text-slate-700" />
                  ) : (
                    <Clock className="h-4.5 w-4.5 text-slate-600" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14px] font-extrabold text-slate-900">
                    {addr.title}
                  </div>
                  <div className="truncate text-[12px] font-medium text-slate-400">
                    {addr.detail}
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
              </button>
            ))}
          </div>

          {/* Auto-Sliding Diagonal Promo Carousel (Bike, EV Scooter, 3-Wheeler, Mini-Truck) */}
          <PromoCarousel />

          {/* Choose Vehicle 4-Column Card Grid (Switches dynamically between Send Parcel & Book Truck!) */}
          <section className="space-y-3 pt-1">
            <button
              type="button"
              onClick={() => navigateTo('services')}
              className="flex w-full items-center justify-between text-left"
            >
              <div>
                <h2 className="text-[16.5px] font-extrabold tracking-tight text-slate-900">
                  {serviceMode === 'truck' ? 'Choose Loading Truck' : 'Choose Vehicle'}
                </h2>
                <p className="text-[11px] font-medium text-slate-400">
                  {serviceMode === 'truck'
                    ? 'Heavy cargo, shifting & wholesale loads'
                    : 'Fast city couriers & parcel drops'}
                </p>
              </div>
              <ChevronRight className="h-4.5 w-4.5 text-slate-400" />
            </button>

            <div
              key={serviceMode}
              className="grid grid-cols-4 gap-2 animate-slide-text-in"
            >
              {visibleVehicles.map((veh) => (
                <button
                  key={veh.id}
                  type="button"
                  onClick={() =>
                    openBooking({
                      vehicleId: veh.id,
                      mode: veh.category,
                    })
                  }
                  className="tap-scale relative flex flex-col items-center pt-2"
                >
                  {veh.badge && (
                    <span className="absolute top-0 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FF5613] px-2 py-0.5 text-[8.5px] font-extrabold tracking-wide text-white shadow-sm">
                      {veh.badge}
                    </span>
                  )}
                  <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-slate-100 bg-[#f6f7f9] p-1.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                    <img
                      src={veh.image}
                      alt={veh.name}
                      loading="eager"
                      className="h-full w-full object-contain mix-blend-multiply select-none"
                      draggable={false}
                    />
                  </div>
                  <span className="mt-1.5 text-center text-[11px] font-bold text-slate-800 leading-tight">
                    {veh.name}
                  </span>
                  <span className="text-[9.5px] font-semibold text-slate-400">
                    {veh.capacity.replace('Up to ', '')}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Trust & Safety Promise Cards: Live Track · Safe & OTP · Your Items */}
          <section className="space-y-2.5 pt-1">
            <h3 className="text-[14px] font-extrabold tracking-tight text-slate-900">
              Why send with RideBasket?
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  icon: Radio,
                  title: 'Live Track',
                  sub: 'Real-time GPS route updates',
                  bg: 'bg-orange-50 border-orange-100',
                  iconBg: 'bg-[#FF5613] text-white',
                },
                {
                  icon: ShieldCheck,
                  title: '100% Safe',
                  sub: 'OTP verified pickup & drop',
                  bg: 'bg-emerald-50/70 border-emerald-100',
                  iconBg: 'bg-emerald-600 text-white',
                },
                {
                  icon: PackageCheck,
                  title: 'Your Items',
                  sub: 'Insured & careful handling',
                  bg: 'bg-slate-50 border-slate-200/80',
                  iconBg: 'bg-[#141211] text-white',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`flex flex-col items-start rounded-2xl border p-3 ${item.bg}`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl shadow-xs ${item.iconBg}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="mt-2 text-[11.5px] font-extrabold text-slate-900 leading-tight">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[9.5px] font-medium text-slate-500 leading-snug">
                      {item.sub}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* ================= DESKTOP LOGISTICS WEBSITE (>= lg) ================= */}
      <div className="mx-auto hidden max-w-7xl space-y-14 px-6 pt-8 lg:block">
        {/* Split Hero with Live Fare Estimator */}
        <section className="grid grid-cols-12 items-stretch gap-8">
          <div className="col-span-7 flex flex-col justify-between rounded-[2rem] border border-slate-200/80 bg-white p-10 shadow-sm">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold text-[#FF5613]">
                <Truck className="h-3.5 w-3.5" />
                Live Pickup · {activeAddress.short || activeAddress.title}
              </span>

              <h1 className="mt-5 text-5xl font-extrabold leading-[1.08] tracking-tight text-slate-950">
                Send parcels &amp; cargo
                <br />
                in <span className="text-[#FF5613]">minutes.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Book Bike couriers, EV Scooters, 3-Wheeler cargo autos &amp; Mini-Trucks with
                live GPS pickup, OTP-verified handover, and upfront fares.
              </p>
            </div>

            {/* Instant Fare Estimator */}
            <div className="mt-8 space-y-3 rounded-3xl border border-slate-200 bg-slate-50/90 p-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setServiceMode('parcel')}
                  className={`rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                    serviceMode === 'parcel'
                      ? 'bg-[#110e0c] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white'
                  }`}
                >
                  Send Parcel
                </button>
                <button
                  type="button"
                  onClick={() => setServiceMode('truck')}
                  className={`rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                    serviceMode === 'truck'
                      ? 'bg-[#FF5613] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white'
                  }`}
                >
                  Book Truck
                </button>
              </div>

              <div className="grid grid-cols-12 gap-3">
                <button
                  type="button"
                  onClick={() => setIsLocationOpen(true)}
                  className="col-span-6 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-left text-sm font-semibold text-slate-800 hover:border-orange-300"
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF5613]" />
                  <span className="truncate">{activeAddress.short || activeAddress.title}</span>
                </button>
                <div className="col-span-6 relative">
                  <Navigation className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <select
                    value={dropId}
                    onChange={(e) => setDropId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm font-semibold text-slate-800 focus:border-[#FF5613] focus:outline-none"
                  >
                    {CITY_LOCATIONS.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-4 text-xs font-bold text-slate-600">
                  <span>{estKm} km est.</span>
                  <span>Bike ~₹{Math.round(39 + estKm * 11)}</span>
                  <span>Mini-Truck ~₹{Math.round(299 + estKm * 34)}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      mode: serviceMode,
                      vehicleId: serviceMode === 'truck' ? 'truck' : 'bike',
                      dropText: dropLoc.detail,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF5613] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#ea4508]"
                >
                  Book Now <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-6 border-t border-slate-100 pt-6">
              <div>
                <div className="text-2xl font-extrabold text-slate-900">30 min</div>
                <div className="text-xs font-medium text-slate-500">Avg. parcel delivery</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900">10,000+</div>
                <div className="text-xs font-medium text-slate-500">Businesses trust us</div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-2xl font-extrabold text-slate-900">
                  4.9 <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                </div>
                <div className="text-xs font-medium text-slate-500">Verified OTP deliveries</div>
              </div>
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-5">
            <RouteMap pickup={pickupLoc} drop={dropLoc} vehicleEmoji="🏍️" className="h-64 w-full shadow-sm" />

            {/* Desktop Auto-Sliding Promo Carousel */}
            <PromoCarousel tall />
          </div>
        </section>

        {/* Choose Vehicle 4-Column Desktop Showcase */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Choose your vehicle
              </h2>
              <p className="text-sm text-slate-500">From urgent envelopes to 1,200 kg house shifting</p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('services')}
              className="inline-flex items-center gap-1 text-sm font-bold text-[#FF5613]"
            >
              Compare all rates <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div key={serviceMode} className="grid grid-cols-4 gap-5 animate-slide-text-in">
            {visibleVehicles.map((veh) => (
              <button
                key={veh.id}
                type="button"
                onClick={() => openBooking({ vehicleId: veh.id, mode: veh.category })}
                className="group relative flex flex-col items-start rounded-3xl border border-slate-200/80 bg-white p-5 text-left transition-all hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
              >
                {veh.badge && (
                  <span className="absolute top-4 right-4 rounded-full bg-[#FF5613] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                    {veh.badge}
                  </span>
                )}
                <div className="flex h-36 w-full items-center justify-center rounded-2xl bg-[#f6f7f9] p-3">
                  <img
                    src={veh.image}
                    alt={veh.name}
                    className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900">{veh.name}</h3>
                <p className="mt-0.5 text-xs text-slate-500">{veh.tagline}</p>
                <div className="mt-3 flex w-full items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold">
                  <span className="text-slate-600">{veh.capacity}</span>
                  <span className="text-[#FF5613]">From ₹{veh.baseFare}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Guarantee Strip */}
        <section className="grid grid-cols-3 gap-6">
          {[
            { icon: Clock, title: '4–12 Min Pickup', desc: 'Nearby verified riders and mini-trucks ready across the city.' },
            { icon: ShieldCheck, title: 'OTP Handover Safety', desc: 'Secure 4-digit OTP at pickup and drop with live tracking.' },
            { icon: Truck, title: 'Every Load Size', desc: 'Documents, tiffins, shop cartons, or full apartment shifting.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4 rounded-3xl border border-slate-200/80 bg-white p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-[#FF5613]">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
