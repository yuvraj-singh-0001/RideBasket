import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  CheckCircle2,
  Clock,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  VolumeX,
  Wind,
} from 'lucide-react';
import {
  CITY_LOCATIONS,
  DRIVERS,
  RIDE_OPTIONS,
  calcDistanceKm,
} from '../data/places';
import { useApp } from '../context/AppContext';
import RouteMap from '../components/RouteMap';

const RIDE_STEPS = ['Captain assigned', 'Arriving at pickup', 'Trip in progress', 'Completed'];

export default function RidesView() {
  const {
    createRideOrder,
    orders,
    updateOrderStatus,
    navigateTo,
    showToast,
    rideRoute,
    setRideRoute,
  } = useApp();

  const pickupId = rideRoute.pickupId;
  const dropId = rideRoute.dropId;
  const setPickupId = (id) => setRideRoute((prev) => ({ ...prev, pickupId: id }));
  const setDropId = (id) => setRideRoute((prev) => ({ ...prev, dropId: id }));
  const [selectedVehicleId, setSelectedVehicleId] = useState('bike');
  const [quietRide, setQuietRide] = useState(false);
  const [applyRideOffer, setApplyRideOffer] = useState(true);
  const [paymentMode, setPaymentMode] = useState('UPI');

  const pickup = CITY_LOCATIONS.find((l) => l.id === pickupId) || CITY_LOCATIONS[0];
  const drop = CITY_LOCATIONS.find((l) => l.id === dropId) || CITY_LOCATIONS[2];
  const vehicle = RIDE_OPTIONS.find((v) => v.id === selectedVehicleId) || RIDE_OPTIONS[0];
  const distanceKm = calcDistanceKm(pickup, drop);
  const estDurationMin = Math.max(8, Math.round(distanceKm * (vehicle.id === 'bike' ? 2.6 : 3.4)));

  const computeFare = (v) => {
    const raw = Math.round(v.baseFare + distanceKm * v.perKm);
    return applyRideOffer ? Math.max(25, Math.round(raw * 0.9)) : raw;
  };

  const selectedFare = computeFare(vehicle);
  const activeRide = orders.find((o) => o.type === 'ride' && o.status === 'active');

  const handleSwap = () => {
    setRideRoute((prev) => ({ pickupId: prev.dropId, dropId: prev.pickupId }));
  };

  const handleBookRide = () => {
    if (pickupId === dropId) {
      showToast('Pickup and drop locations must be different.', 'error');
      return;
    }
    const driver = DRIVERS[Math.floor(Math.random() * DRIVERS.length)];
    const otp = String(Math.floor(1000 + Math.random() * 9000));
    createRideOrder({
      title: `${vehicle.name} · ${drop.name}`,
      subtitle: `${pickup.name} → ${drop.name}`,
      vehicleName: vehicle.name,
      vehicleEmoji: vehicle.emoji,
      pickupName: pickup.name,
      dropName: drop.name,
      pickupId,
      dropId,
      distanceKm,
      etaMin: vehicle.etaMin,
      total: selectedFare,
      payment: paymentMode,
      driver,
      otp,
      quietRide,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-3 pb-8 lg:px-6 lg:pt-8">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
        {/* Map Column (Top on Mobile, Right Wide on Desktop) */}
        <div className="lg:order-2 lg:col-span-7 space-y-4">
          <RouteMap
            pickup={
              activeRide
                ? CITY_LOCATIONS.find((l) => l.id === activeRide.pickupId) || pickup
                : pickup
            }
            drop={
              activeRide
                ? CITY_LOCATIONS.find((l) => l.id === activeRide.dropId) || drop
                : drop
            }
            vehicleEmoji={activeRide?.vehicleEmoji || vehicle.emoji}
            isLive={Boolean(activeRide)}
            className="h-56 w-full shadow-sm sm:h-72 lg:h-[420px]"
          />

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 text-center shadow-xs">
              <div className="text-xs font-medium text-slate-500">Distance</div>
              <div className="mt-0.5 text-base font-extrabold text-slate-900 lg:text-lg">
                {distanceKm} km
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 text-center shadow-xs">
              <div className="text-xs font-medium text-slate-500">Trip Time</div>
              <div className="mt-0.5 text-base font-extrabold text-slate-900 lg:text-lg">
                ~{estDurationMin} min
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 text-center shadow-xs">
              <div className="text-xs font-medium text-slate-500">Pickup In</div>
              <div className="mt-0.5 text-base font-extrabold text-[#FF5613] lg:text-lg">
                {vehicle.etaMin} min
              </div>
            </div>
          </div>

          {/* Desktop safety callout */}
          <div className="hidden items-center justify-between rounded-3xl border border-orange-200 bg-orange-50/70 p-5 lg:flex">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF5613] text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  PIN-Protected Safe Rides
                </h3>
                <p className="text-xs text-slate-600">
                  Share your 4-digit OTP only after stepping into the vehicle. 24×7 SOS enabled.
                </p>
              </div>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-orange-700 shadow-xs">
              Insured
            </span>
          </div>
        </div>

        {/* Controls / Live Captain Panel */}
        <div className="lg:order-1 lg:col-span-5">
          {activeRide ? (
            <div className="animate-pop-in space-y-5 rounded-3xl border border-orange-200 bg-white p-5 shadow-md lg:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-2.5 py-1 text-[11px] font-extrabold text-orange-800">
                    <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                    {RIDE_STEPS[activeRide.stepIndex || 0]}
                  </span>
                  <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                    {activeRide.vehicleName} on the way
                  </h2>
                  <p className="text-xs font-medium text-slate-500">
                    {activeRide.subtitle}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-900 px-3 py-2 text-center text-white">
                  <div className="text-[9px] font-bold uppercase tracking-wider text-orange-300">
                    OTP
                  </div>
                  <div className="text-lg font-extrabold tracking-widest leading-tight">
                    {activeRide.otp}
                  </div>
                </div>
              </div>

              {/* Driver card */}
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                    {activeRide.vehicleEmoji || '🛵'}
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">
                      {activeRide.driver?.name || 'Rohan Sharma'}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <span className="inline-flex items-center gap-0.5 text-amber-600">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                        {activeRide.driver?.rating || '4.9'}
                      </span>
                      <span>·</span>
                      <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-800 border border-slate-200">
                        {activeRide.driver?.plate || 'KA 03 MQ 4821'}
                      </span>
                    </div>
                  </div>
                </div>
                <a
                  href={`tel:${activeRide.driver?.phone || '+919845022109'}`}
                  className="tap-scale flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5613] text-white shadow-sm hover:bg-[#ea4508]"
                  aria-label="Call driver"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>

              {/* Progress steps */}
              <div className="space-y-2.5">
                {RIDE_STEPS.map((step, idx) => {
                  const done = (activeRide.stepIndex || 0) >= idx;
                  return (
                    <div key={step} className="flex items-center gap-3">
                      <div
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                          done ? 'bg-[#FF5613] text-white' : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {done ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                      </div>
                      <span
                        className={`text-sm ${
                          done ? 'font-bold text-slate-900' : 'font-medium text-slate-400'
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <div>
                  <div className="text-xs text-slate-500">Total Fare ({activeRide.payment})</div>
                  <div className="text-xl font-extrabold text-slate-900">₹{activeRide.total}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      updateOrderStatus(activeRide.id, 'cancelled', 0);
                      showToast('Ride cancelled', 'info');
                    }}
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      updateOrderStatus(activeRide.id, 'completed', 3);
                      showToast('Trip completed! Hope you enjoyed the ride.');
                      navigateTo('orders');
                    }}
                    className="rounded-xl bg-[#FF5613] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#ea4508]"
                  >
                    Complete Trip
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm lg:p-6">
              <div>
                <h1 className="text-xl font-extrabold text-slate-900 lg:text-2xl">
                  Where to today?
                </h1>
                <p className="text-xs font-medium text-slate-500 lg:text-sm">
                  Instant pickups across city zones · Upfront fare
                </p>
              </div>

              {/* Pickup & Drop */}
              <div className="relative space-y-2.5">
                <div className="relative">
                  <span className="absolute top-1/2 left-3.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#FF5613] ring-4 ring-orange-100" />
                  <select
                    value={pickupId}
                    onChange={(e) => setPickupId(e.target.value)}
                    aria-label="Pickup location"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-3 pl-10 pr-10 text-sm font-bold text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                  >
                    {CITY_LOCATIONS.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        Pickup: {loc.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleSwap}
                  aria-label="Swap pickup and drop"
                  className="tap-scale absolute top-1/2 right-3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm hover:border-orange-300 hover:text-orange-700"
                >
                  <ArrowUpDown className="h-3.5 w-3.5" />
                </button>

                <div className="relative">
                  <span className="absolute top-1/2 left-3.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-slate-900 ring-4 ring-slate-200" />
                  <select
                    value={dropId}
                    onChange={(e) => setDropId(e.target.value)}
                    aria-label="Drop location"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-3 pl-10 pr-10 text-sm font-bold text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                  >
                    {CITY_LOCATIONS.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        Drop: {loc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Vehicle options */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Choose ride
                  </span>
                  <button
                    type="button"
                    onClick={() => setApplyRideOffer((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold transition-colors ${
                      applyRideOffer
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    {applyRideOffer ? 'RIDE10 applied (10% OFF)' : 'Apply 10% OFF'}
                  </button>
                </div>

                <div className="space-y-2">
                  {RIDE_OPTIONS.map((opt) => {
                    const isSelected = selectedVehicleId === opt.id;
                    const fare = computeFare(opt);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedVehicleId(opt.id)}
                        className={`tap-scale flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-all ${
                          isSelected
                            ? 'border-[#FF5613] bg-orange-50/70 ring-2 ring-orange-500/15'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
                            {opt.emoji}
                          </span>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm font-extrabold text-slate-900">
                                {opt.name}
                              </span>
                              <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-slate-500">
                                <Users className="h-3 w-3" />
                                {opt.seats}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500">{opt.tagline}</p>
                            <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-bold text-orange-700">
                              <Clock className="h-2.5 w-2.5" />
                              {opt.etaMin} min away
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-base font-extrabold text-slate-900">₹{fare}</div>
                          {applyRideOffer && (
                            <div className="text-[10px] font-medium text-slate-400 line-through">
                              ₹{Math.round(opt.baseFare + distanceKm * opt.perKm)}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferences & Payment */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setQuietRide((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                    quietRide
                      ? 'border-[#FF5613] bg-orange-50 text-orange-800'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  {vehicle.id === 'mini' || vehicle.id === 'prime' ? (
                    <Wind className="h-3.5 w-3.5" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" />
                  )}
                  {vehicle.id === 'mini' || vehicle.id === 'prime' ? 'AC Preferred' : 'Quiet Ride'}
                </button>

                <div className="flex rounded-xl bg-slate-100 p-1">
                  {['UPI', 'WALLET', 'CASH'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPaymentMode(mode)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                        paymentMode === mode
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-500'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleBookRide}
                className="tap-scale flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF5613] py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-600/25 transition-colors hover:bg-[#ea4508]"
              >
                Book {vehicle.name} · ₹{selectedFare}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
