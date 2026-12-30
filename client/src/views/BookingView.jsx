import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  LocateFixed,
  Navigation,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import {
  CITY_LOCATIONS,
  DRIVERS,
  PARCEL_TYPES,
  PROMO_CODES,
  SCHEDULE_OPTIONS,
  VEHICLES,
} from '../data/logistics';
import { useApp } from '../context/AppContext';
import RouteMap from '../components/RouteMap';

export default function BookingView() {
  const {
    activeAddress,
    detectLiveLocation,
    isLocating,
    selectedVehicleId,
    setSelectedVehicleId,
    scheduleSlot,
    setScheduleSlot,
    dropDraft,
    setDropDraft,
    promoDraft,
    setPromoDraft,
    createOrder,
    navigateTo,
    walletBalance,
    bookingReceiver,
    showToast,
  } = useApp();

  const [parcelTypeId, setParcelTypeId] = useState('docs');
  const [receiverName, setReceiverName] = useState(bookingReceiver?.name || '');
  const [receiverPhone, setReceiverPhone] = useState(bookingReceiver?.phone || '');
  const [paymentMode, setPaymentMode] = useState(
    bookingReceiver?.payer === 'receiver' ? 'CASH' : 'UPI'
  );
  const [promoApplied, setPromoApplied] = useState(Boolean(promoDraft && PROMO_CODES[promoDraft]));

  useEffect(() => {
    if (bookingReceiver?.name) setReceiverName(bookingReceiver.name);
    if (bookingReceiver?.phone) setReceiverPhone(bookingReceiver.phone);
    if (bookingReceiver?.payer === 'receiver') setPaymentMode('CASH');
  }, [bookingReceiver]);

  useEffect(() => {
    if (promoDraft && PROMO_CODES[promoDraft]) setPromoApplied(true);
  }, [promoDraft]);

  const vehicle = VEHICLES.find((v) => v.id === selectedVehicleId) || VEHICLES[0];
  const parcelType = PARCEL_TYPES.find((p) => p.id === parcelTypeId) || PARCEL_TYPES[0];
  const schedule = SCHEDULE_OPTIONS.find((s) => s.id === scheduleSlot) || SCHEDULE_OPTIONS[0];
  const activePromo = promoApplied ? PROMO_CODES[promoDraft] : null;

  const estKm = dropDraft.trim() ? Math.max(2.5, Math.min(18, Math.round((4 + dropDraft.length * 0.25) * 10) / 10)) : 5.4;
  const rawFare = Math.round(vehicle.baseFare + estKm * vehicle.perKm);
  const discount = activePromo
    ? activePromo.pct
      ? Math.min(Math.round((rawFare * activePromo.pct) / 100), activePromo.max || 120)
      : activePromo.flat || 0
    : 0;
  const finalFare = Math.max(29, rawFare - discount);

  const handleBook = (e) => {
    e.preventDefault();
    if (!dropDraft.trim()) {
      showToast('Please enter a drop / delivery address', 'error');
      return;
    }
    const driver = DRIVERS[Math.floor(Math.random() * DRIVERS.length)];
    const otp = String(Math.floor(1000 + Math.random() * 9000));
    createOrder({
      type: vehicle.category,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      vehicleImage: vehicle.image,
      title: `${parcelType.label} · ${dropDraft.trim().split(',')[0]}`,
      pickupText: activeAddress.short || activeAddress.title,
      dropText: dropDraft.trim(),
      receiverName: receiverName.trim() || 'Receiver',
      receiverPhone: receiverPhone.trim() || '+91 98765 00112',
      parcelType: parcelType.label,
      scheduleLabel: schedule.label,
      distanceKm: estKm,
      total: finalFare,
      payment: paymentMode,
      driver,
      otp,
    });
    setDropDraft('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-3 pb-8 lg:px-6 lg:pt-8">
      <button
        type="button"
        onClick={() => navigateTo('home')}
        className="mb-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </button>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
        {/* Booking Form */}
        <form
          onSubmit={handleBook}
          className="space-y-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-7 lg:p-6"
        >
          {/* Pickup & Drop */}
          <div className="space-y-3">
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  Pickup location
                </label>
                <button
                  type="button"
                  onClick={() => detectLiveLocation({ silent: false })}
                  className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#FF5613]"
                >
                  <LocateFixed className={`h-3 w-3 ${isLocating ? 'animate-spin' : ''}`} />
                  {isLocating ? 'Locating...' : 'Refresh GPS'}
                </button>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-bold text-slate-900">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF5613]" />
                <span className="truncate">{activeAddress.short || activeAddress.title}</span>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Drop / delivery address
              </label>
              <div className="relative">
                <Navigation className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={dropDraft}
                  onChange={(e) => setDropDraft(e.target.value)}
                  placeholder="Enter delivery area, street or landmark"
                  className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm font-semibold text-slate-900 focus:border-[#FF5613] focus:outline-none focus:ring-4 focus:ring-orange-500/10"
                />
              </div>
              {/* Quick drop chips */}
              <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-1">
                {CITY_LOCATIONS.slice(1, 5).map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setDropDraft(loc.detail)}
                    className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-600 hover:border-orange-300 hover:text-[#FF5613]"
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Choose Vehicle */}
          <div>
            <label className="mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Select vehicle
            </label>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:grid sm:grid-cols-3">
              {VEHICLES.map((v) => {
                const isSelected = v.id === selectedVehicleId;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVehicleId(v.id)}
                    className={`tap-scale flex w-[92px] shrink-0 flex-col items-center rounded-2xl border p-2 text-center transition-all sm:w-auto ${
                      isSelected
                        ? 'border-[#FF5613] bg-orange-50/70 ring-2 ring-orange-500/15'
                        : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                    }`}
                  >
                    <img
                      src={v.image}
                      alt={v.name}
                      className="h-12 w-12 object-contain mix-blend-multiply"
                    />
                    <span className="mt-1 whitespace-nowrap text-[11px] font-extrabold text-slate-900">
                      {v.name}
                    </span>
                    <span className="text-[10px] font-bold text-[#FF5613]">
                      ₹{Math.round(v.baseFare + estKm * v.perKm)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Parcel Type */}
          <div>
            <label className="mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Item category
            </label>
            <div className="flex flex-wrap gap-2">
              {PARCEL_TYPES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setParcelTypeId(p.id)}
                  className={`tap-scale inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
                    parcelTypeId === p.id
                      ? 'border-[#110e0c] bg-[#110e0c] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  <span>{p.emoji}</span>
                  <span>{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Receiver Details */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={receiverName}
              onChange={(e) => setReceiverName(e.target.value)}
              placeholder="Receiver name"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold focus:border-[#FF5613] focus:bg-white focus:outline-none"
            />
            <input
              type="tel"
              inputMode="numeric"
              value={receiverPhone}
              onChange={(e) => setReceiverPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Receiver mobile number"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold focus:border-[#FF5613] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Schedule Slot */}
          <div className="flex flex-wrap items-center gap-2">
            {SCHEDULE_OPTIONS.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => setScheduleSlot(slot.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                  scheduleSlot === slot.id
                    ? 'border-[#FF5613] bg-orange-50 text-[#FF5613]'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                {slot.label}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="tap-scale flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF5613] py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-600/25 lg:hidden"
          >
            Confirm {vehicle.name} · ₹{finalFare}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Map + Fare Summary */}
        <div className="space-y-4 lg:col-span-5">
          <RouteMap
            pickup={CITY_LOCATIONS[0]}
            drop={CITY_LOCATIONS[1]}
            vehicleEmoji={vehicle.emoji}
            className="h-52 w-full shadow-sm lg:h-64"
          />

          <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <h2 className="text-base font-extrabold text-slate-900">Fare Summary</h2>

            {/* Promo Chips */}
            <div className="flex flex-wrap gap-1.5">
              {Object.values(PROMO_CODES).map((p) => {
                const isSel = promoApplied && promoDraft === p.code;
                return (
                  <button
                    key={p.code}
                    type="button"
                    onClick={() => {
                      setPromoDraft(p.code);
                      setPromoApplied(true);
                      showToast(`${p.code} applied!`);
                    }}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-extrabold ${
                      isSel
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-dashed border-orange-300 bg-orange-50/50 text-[#FF5613]'
                    }`}
                  >
                    {isSel ? <Check className="h-3 w-3" /> : <Tag className="h-3 w-3" />}
                    {p.code}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>
                  {vehicle.name} ({estKm} km)
                </span>
                <span className="font-bold text-slate-900">₹{rawFare}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-bold text-emerald-700">
                  <span>Promo ({promoDraft})</span>
                  <span>−₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-slate-900">
                <span>Total Payable</span>
                <span className="text-[#FF5613]">₹{finalFare}</span>
              </div>
            </div>

            {/* Payment Selector */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-bold text-slate-500">
                <span>Payment</span>
                <span>Wallet: ₹{walletBalance}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['UPI', 'WALLET', 'CASH'].map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => setPaymentMode(pm)}
                    className={`rounded-xl border py-2 text-xs font-bold ${
                      paymentMode === pm
                        ? 'border-[#110e0c] bg-[#110e0c] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {pm}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-600">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF5613]" />
              OTP-protected pickup &amp; live drop tracking
            </div>

            <button
              type="button"
              onClick={handleBook}
              className="tap-scale hidden w-full items-center justify-center gap-2 rounded-2xl bg-[#FF5613] py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-600/25 hover:bg-[#ea4508] lg:flex"
            >
              Confirm {vehicle.name} · ₹{finalFare}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
