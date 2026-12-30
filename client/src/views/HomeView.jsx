import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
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
import DesktopPromoCarousel from '../components/DesktopPromoCarousel';
import DesktopHowItWorks from '../components/DesktopHowItWorks';
import DesktopContactSection from '../components/DesktopContactSection';
import DesktopAppDownloadStrip from '../components/DesktopAppDownloadStrip';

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
      <div className="hidden lg:block">
        <div className="mx-auto max-w-7xl space-y-16 px-6 pt-10">
        {/* Clean Open Editorial SEO Hero (No heavy boxes, no fake clipped map!) */}
        <section
          aria-labelledby="hero-heading"
          className="grid grid-cols-12 items-center gap-12 py-6"
        >
          {/* Left SEO Copy & Actions */}
          <div className="col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FF5613]">
              <span className="h-2 w-2 rounded-full bg-[#FF5613]" />
              Fast • Safe • Smart Logistics
            </div>

            <h1
              id="hero-heading"
              className="text-[3.5rem] font-extrabold leading-[1.06] tracking-tight text-slate-950 xl:text-[4rem]"
            >
              Send parcels, couriers
              <br />
              &amp; cargo <span className="text-[#FF5613]">in minutes.</span>
            </h1>

            <p className="max-w-xl text-lg font-medium leading-relaxed text-slate-600">
              RideBasket is India&apos;s on-demand delivery platform for urgent documents,
              tiffin boxes, wholesale cartons, and home shifting. Book verified{' '}
              <strong className="font-bold text-slate-900">
                Bikes, EV Scooters, 3-Wheelers &amp; Mini-Trucks
              </strong>{' '}
              with live GPS tracking, OTP-verified handover, and transparent upfront fares.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => navigateTo('plan', { mode: 'parcel' })}
                className="tap-scale inline-flex items-center gap-2 rounded-2xl bg-[#FF5613] px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(255,86,19,0.28)] transition-all hover:bg-[#ea4508]"
              >
                <span>Send a Parcel</span>
                <ArrowRight className="h-4 w-4 stroke-[2.6]" />
              </button>

              <button
                type="button"
                onClick={() => navigateTo('plan', { mode: 'truck' })}
                className="tap-scale inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-50"
              >
                <Truck className="h-4 w-4 text-[#FF5613]" />
                <span>Book a Truck</span>
              </button>
            </div>

            {/* Clean Inline Trust Metrics */}
            <div className="flex flex-wrap items-center gap-10 border-t border-slate-200/80 pt-6">
              <div>
                <div className="text-2xl font-extrabold tracking-tight text-slate-950">30 min</div>
                <div className="text-xs font-medium text-slate-500">Avg. parcel delivery</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold tracking-tight text-slate-950">10,000+</div>
                <div className="text-xs font-medium text-slate-500">Businesses &amp; senders</div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-2xl font-extrabold tracking-tight text-slate-950">
                  4.9 <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                </div>
                <div className="text-xs font-medium text-slate-500">OTP-verified ratings</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold tracking-tight text-[#FF5613]">20 kg–3.5T</div>
                <div className="text-xs font-medium text-slate-500">Complete fleet range</div>
              </div>
            </div>
          </div>

          {/* Right Open Seamless Illustration */}
          <div className="col-span-5 flex items-center justify-center">
            <img
              src="/onboarding-logistics.jpg"
              alt="RideBasket delivery EV scooter, parcel boxes and mini-truck illustration"
              className="w-full max-w-[520px] object-contain mix-blend-multiply select-none"
              draggable={false}
            />
          </div>
        </section>

        {/* Modern Desktop Fleet Showcase (Choose your vehicle) */}
        <section
          aria-labelledby="fleet-heading"
          className="space-y-8"
        >
          {/* Centered Section Header + Proper Subheading + Mode Switcher */}
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FF5613] ring-1 ring-orange-200/70">
              Our Fleet
            </span>
            <div className="max-w-2xl space-y-2">
              <h2
                id="fleet-heading"
                className="text-4xl font-extrabold tracking-tight text-slate-950"
              >
                Choose your vehicle
              </h2>
              <p className="text-[15px] font-medium leading-relaxed text-slate-500">
                From urgent documents and everyday parcels to wholesale cartons and full house
                shifting — pick the exact vehicle size with upfront fares and zero hidden charges.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_6px_20px_rgba(15,23,42,0.04)]">
              {[
                { id: 'parcel', label: 'Parcel & Couriers' },
                { id: 'truck', label: 'Loading Trucks' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setServiceMode(tab.id)}
                  className={`tap-scale rounded-xl px-5 py-2 text-xs font-extrabold transition-all ${
                    serviceMode === tab.id
                      ? 'bg-[#110e0c] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Modern Elevated Vehicle Cards */}
          <div key={serviceMode} className="grid grid-cols-4 gap-6 animate-slide-text-in">
            {visibleVehicles.map((veh) => (
              <div
                key={veh.id}
                onClick={() => openBooking({ vehicleId: veh.id, mode: veh.category })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) =>
                  e.key === 'Enter' && openBooking({ vehicleId: veh.id, mode: veh.category })
                }
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-300/90 hover:shadow-[0_22px_50px_rgba(255,86,19,0.12)]"
              >
                {/* Top badge */}
                {veh.badge && (
                  <span className="absolute top-4 right-4 z-10 rounded-full bg-[#FF5613] px-2.5 py-1 text-[9.5px] font-extrabold tracking-wide text-white shadow-[0_4px_12px_rgba(255,86,19,0.3)]">
                    {veh.badge}
                  </span>
                )}

                {/* Vehicle Studio Stage */}
                <div className="relative flex h-40 w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#f8f8fa] to-[#f1f2f5] p-4 transition-colors group-hover:from-[#fff7f2] group-hover:to-[#ffefe5]">
                  <img
                    src={veh.image}
                    alt={`${veh.name} — ${veh.capacity} delivery vehicle`}
                    className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Title & Tagline */}
                <div className="mt-4 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold tracking-tight text-slate-950">
                      {veh.name}
                    </h3>
                    <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      {veh.etaMin} min ETA
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500">
                    {veh.tagline}
                  </p>

                  {/* Spec Chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-lg border border-slate-100 bg-slate-50 px-2 py-1 text-[10.5px] font-bold text-slate-700">
                      {veh.capacity}
                    </span>
                    <span className="rounded-lg border border-slate-100 bg-slate-50 px-2 py-1 text-[10.5px] font-bold text-slate-500">
                      {veh.size}
                    </span>
                  </div>
                </div>

                {/* Pricing + Modern CTA Footer */}
                <div className="mt-4 flex items-end justify-between gap-2 border-t border-slate-100 pt-4">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Starts at
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-extrabold tracking-tight text-slate-950">
                        ₹{veh.baseFare}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        + ₹{veh.perKm}/km
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-xl bg-[#110e0c] px-3.5 py-2 text-xs font-extrabold text-white transition-colors group-hover:bg-[#FF5613]">
                    Book
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => navigateTo('services')}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-extrabold text-slate-800 shadow-xs transition-colors hover:border-orange-300 hover:text-[#FF5613]"
            >
              View all 6 vehicles &amp; rate card <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
        </div>

        {/* True Edge-to-Edge Full-Width Sliding Desktop Promo Carousel (Strictly Desktop >= lg) */}
        <DesktopPromoCarousel />

        <div className="mx-auto max-w-7xl space-y-16 px-6 pt-14 pb-8">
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

        {/* SEO-Friendly Open Editorial About RideBasket Section (No Card Box · Desktop Only) */}
        <section
          aria-labelledby="about-ridebasket-heading"
          className="border-t border-slate-200/80 pt-16"
        >
          <div className="grid grid-cols-12 items-center gap-14">
            <div className="col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5613]">
                <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
                About RideBasket
              </div>

              <h2
                id="about-ridebasket-heading"
                className="text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-950 xl:text-[2.75rem]"
              >
                Built for fast, safe &amp; transparent{' '}
                <span className="text-[#FF5613]">city-wide logistics.</span>
              </h2>

              <p className="max-w-2xl text-[15.5px] leading-[1.75] text-slate-600">
                <strong className="font-bold text-slate-950">RideBasket</strong> is an on-demand
                parcel delivery, courier, and commercial goods transport platform connecting
                households, shopkeepers, D2C brands, and businesses with verified delivery partners
                in minutes. Whether you need to send an urgent document across town by{' '}
                <strong className="font-semibold text-slate-900">Bike or EV Scooter</strong>, move
                wholesale cartons via a{' '}
                <strong className="font-semibold text-slate-900">3-Wheeler Cargo</strong>, or shift
                furniture with a{' '}
                <strong className="font-semibold text-slate-900">
                  Mini-Truck, Pickup 8ft, or 14ft Container
                </strong>
                , RideBasket gives you upfront per-kilometer pricing with zero hidden charges.
              </p>

              {/* Open Hairline Feature List (No Cards) */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-slate-200/80 pt-6 text-sm font-semibold text-slate-800">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5613]" />
                  <span>Live GPS pickup &amp; real-time route map</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5613]" />
                  <span>4-digit OTP verified handover security</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5613]" />
                  <span>Instant digital invoice &amp; WhatsApp tracking</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5613]" />
                  <span>Sender Online Pay or Receiver COD options</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <button
                  type="button"
                  onClick={() => openBooking({ mode: 'parcel', vehicleId: 'bike' })}
                  className="tap-scale inline-flex items-center gap-2 rounded-2xl bg-[#110e0c] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(17,14,12,0.18)] transition-colors hover:bg-[#FF5613]"
                >
                  <span>Book Your First Delivery</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('services')}
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-700 underline-offset-4 transition-colors hover:text-[#FF5613] hover:underline"
                >
                  Explore fleet &amp; pricing
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Open Editorial Fleet Showcase + Hairline Stats (No Card Wrapper) */}
            <div className="col-span-5 space-y-8">
              <div className="grid grid-cols-2 items-center gap-x-6 gap-y-5">
                {[
                  { src: '/veh-bike.jpg', alt: 'RideBasket Bike Courier' },
                  { src: '/veh-ev.jpg', alt: 'RideBasket EV Delivery Scooter' },
                  { src: '/veh-auto.jpg', alt: 'RideBasket 3-Wheeler Cargo' },
                  { src: '/veh-truck.jpg', alt: 'RideBasket Mini-Truck' },
                ].map((v) => (
                  <div key={v.src} className="flex h-28 items-center justify-center">
                    <img
                      src={v.src}
                      alt={v.alt}
                      className="h-full w-full object-contain mix-blend-multiply select-none transition-transform duration-300 hover:scale-105"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-6 border-t border-slate-200/90 pt-6">
                <div>
                  <div className="text-2xl font-extrabold tracking-tight text-slate-950">
                    20 kg–3.5T
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">
                    Flexible load range
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold tracking-tight text-[#FF5613]">
                    24×7
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">
                    Instant &amp; scheduled
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold tracking-tight text-slate-950">
                    ₹0
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">
                    Hidden charges
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* App Download + Centered Scannable QR Code ("Get Your App") */}
          <DesktopAppDownloadStrip />
        </section>

        {/* Real-Time Animated Connected 3-Step Flow (Desktop Only) */}
        <DesktopHowItWorks />

        {/* Open Centered SEO FAQ Section (No Card Box · Desktop Only) */}
        <section
          aria-labelledby="faq-heading"
          className="border-t border-slate-200/80 pt-16"
        >
          <div className="mx-auto max-w-4xl space-y-12">
            {/* Centered Heading & Subheading */}
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5613]">
                <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
                FAQ
                <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
              </div>
              <h2
                id="faq-heading"
                className="text-3xl font-extrabold tracking-tight text-slate-950 xl:text-4xl"
              >
                Frequently asked questions
              </h2>
              <p className="max-w-2xl text-[15px] leading-relaxed text-slate-600">
                Everything you need to know about RideBasket parcel couriers, EV scooters, cargo
                trucks, pricing, digital invoices, and OTP-verified handover safety.
              </p>
            </div>

            {/* Clean One-by-One Stacked Questions (No Card Box) */}
            <div className="border-t border-b border-slate-200/90 divide-y divide-slate-200/90">
              {[
                {
                  q: 'What can I send using RideBasket?',
                  a: 'You can send documents, keys, tiffins, clothes, electronics, shop wholesale cartons, appliances, and full home or office furniture using our Bikes, EV Scooters, 3-Wheelers, Mini-Trucks, 8ft Pickups, and 14ft Containers.',
                },
                {
                  q: 'How is the delivery fare calculated?',
                  a: 'Fares are calculated upfront based on the exact road driving distance and selected vehicle category. You see the final price before confirming — with zero hidden charges or surprise surcharges.',
                },
                {
                  q: 'How does OTP delivery verification work?',
                  a: 'Every booking generates a unique 4-digit Pickup OTP. Share it only with your verified RideBasket partner at handover, and track the partner live all the way to the drop location.',
                },
                {
                  q: 'Can the receiver pay cash on delivery (COD)?',
                  a: 'Yes! While entering receiver details you can choose either Sender Pays (Online via UPI/Card/Wallet) or Receiver Pays (Cash on Delivery) at the destination.',
                },
                {
                  q: 'Which vehicles are available and how much weight do they carry?',
                  a: 'RideBasket offers 6 vehicle types: Bike Courier & EV Scooter (up to 20 kg), 3-Wheeler Cargo (up to 500 kg), Mini-Truck (up to 1,000 kg), Pickup 8ft (up to 1,500 kg), and 14ft Weather-Proof Container Truck (up to 3,500 kg).',
                },
                {
                  q: 'Can I track my delivery live and share the link with the receiver?',
                  a: 'Yes! As soon as a partner accepts your booking, you can watch their live GPS route, distance in meters, and ETA on the map. Tap "Share Live Tracking" to send the update directly to the receiver on WhatsApp.',
                },
                {
                  q: 'Can I schedule a pickup in advance or book intercity drops?',
                  a: 'Yes! Choose instant pickup (4–12 min arrival) or schedule a slot like 30 mins later, Today Evening, or Tomorrow Morning. We also support NCR/intercity hubs including Gurugram, Noida, Faridabad, and Airport Cargo.',
                },
                {
                  q: 'Do you provide digital invoices for business deliveries?',
                  a: 'Every RideBasket booking includes an instant downloadable digital invoice with booking ID, vehicle details, route distance, receiver info, and complete fare breakdown — ideal for shops, D2C brands, and offices.',
                },
                {
                  q: 'What if I am sending fragile or high-value items?',
                  a: 'Simply enable the "Fragile / Handle with care" option while selecting your parcel category so your assigned partner receives careful handling instructions before pickup.',
                },
                {
                  q: 'How fast does a RideBasket partner arrive for pickup?',
                  a: 'Bikes and EV Scooters usually arrive within 4–6 minutes, 3-Wheeler Cargo autos in around 8 minutes, and Mini-Trucks or larger trucks within 12–20 minutes depending on live city traffic.',
                },
              ].map((item, idx) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[16px] font-extrabold text-slate-900 transition-colors hover:text-[#FF5613]">
                    <span className="flex items-baseline gap-4">
                      <span className="text-xs font-extrabold tabular-nums text-[#FF5613]/80">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.q}</span>
                    </span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#FF5613] transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 pl-9 pr-10 text-[15px] leading-relaxed text-slate-600">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Get in Touch Contact Form (Desktop Only) */}
        <DesktopContactSection />
        </div>
      </div>
    </div>
  );
}
