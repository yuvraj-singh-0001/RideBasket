import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  CreditCard,
  Loader2,
  Wallet,
  Zap,
} from 'lucide-react';
import {
  DRIVERS,
  SCHEDULE_OPTIONS,
  VEHICLES,
} from '../data/logistics';
import { useApp } from '../context/AppContext';
import RealRouteMap from '../components/RealRouteMap';

function formatArrivalClock(addMinutes) {
  const d = new Date(Date.now() + addMinutes * 60000);
  let hrs = d.getHours();
  const mins = String(d.getMinutes()).padStart(2, '0');
  const ampm = hrs >= 12 ? 'pm' : 'am';
  hrs = hrs % 12 || 12;
  return `${hrs}:${mins}${ampm}`;
}

export default function ChooseVehicleView() {
  const {
    activeAddress,
    pickupDraft,
    dropDraft,
    pickupCoords,
    dropCoords,
    liveCoords,
    bookingPackage,
    bookingReceiver,
    selectedVehicleId,
    setSelectedVehicleId,
    scheduleSlot,
    setScheduleSlot,
    walletBalance,
    createOrder,
    navigateTo,
    showToast,
  } = useApp();

  const [routeMetrics, setRouteMetrics] = useState({ km: 14.2, durationMin: 32 });
  const [paymentMode, setPaymentMode] = useState(
    bookingReceiver?.payer === 'receiver' ? 'CASH' : 'UPI'
  );
  const [showPaymentSheet, setShowPaymentSheet] = useState(false);
  const [showScheduleSheet, setShowScheduleSheet] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  const pickupShort = (pickupDraft || activeAddress?.short || activeAddress?.title || 'Sainik Farm')
    .split(',')[0]
    .trim();
  const dropShort = (dropDraft || 'Connaught Place').split(',')[0].trim();

  // Show best 4 vehicles matched to chosen load weight!
  const matchedVehicles = useMemo(() => {
    if (bookingPackage?.sizeId === 'bulk' || bookingPackage?.sizeId === 'large') {
      return [
        VEHICLES.find((v) => v.id === 'auto'),
        VEHICLES.find((v) => v.id === 'truck'),
        VEHICLES.find((v) => v.id === 'pickup'),
        VEHICLES.find((v) => v.id === 'container'),
      ].filter(Boolean);
    }
    return [
      VEHICLES.find((v) => v.id === 'ev'),
      VEHICLES.find((v) => v.id === 'bike'),
      VEHICLES.find((v) => v.id === 'auto'),
      VEHICLES.find((v) => v.id === 'truck'),
    ].filter(Boolean);
  }, [bookingPackage?.sizeId]);

  const computeFare = (veh) => {
    // Fair distance-based calculation scaled smoothly to OSRM driving km
    const dist = routeMetrics.km || 8;
    const raw =
      veh.id === 'ev'
        ? Math.round(29 + dist * 4.9)
        : veh.id === 'bike'
        ? Math.round(25 + dist * 4.2)
        : veh.id === 'auto'
        ? Math.round(80 + dist * 11.2)
        : veh.id === 'truck'
        ? Math.round(160 + dist * 20.4)
        : veh.id === 'pickup'
        ? Math.round(240 + dist * 27)
        : Math.round(490 + dist * 39);
    return bookingPackage?.fragile ? raw + (veh.category === 'parcel' ? 10 : 25) : raw;
  };

  const activeVehicle =
    matchedVehicles.find((v) => v.id === selectedVehicleId) || matchedVehicles[0];
  const activeFare = computeFare(activeVehicle);

  const activePaymentLabel =
    paymentMode === 'UPI'
      ? 'Pay Online (UPI / Card)'
      : paymentMode === 'WALLET'
      ? `RideBasket Wallet (₹${walletBalance})`
      : 'Cash on Delivery';

  const currentSchedule =
    SCHEDULE_OPTIONS.find((s) => s.id === scheduleSlot) || SCHEDULE_OPTIONS[0];

  const handleConfirmBooking = () => {
    if (isConfirming) return;
    setIsConfirming(true);
    setTimeout(() => {
      const driver = DRIVERS[Math.floor(Math.random() * DRIVERS.length)];
      const otp = String(Math.floor(1000 + Math.random() * 9000));
      createOrder({
        type: activeVehicle.category,
        vehicleId: activeVehicle.id,
        vehicleName: activeVehicle.name,
        vehicleImage: activeVehicle.image,
        title: `${bookingPackage?.categoryLabel || 'Parcel'} · ${dropShort}`,
        pickupText: pickupDraft || activeAddress?.short || activeAddress?.title || 'Pickup',
        dropText: dropDraft || 'Drop location',
        receiverName: bookingReceiver?.name || 'Receiver',
        receiverPhone: bookingReceiver?.phone || '+91 98765 00112',
        parcelType: bookingPackage?.categoryLabel || 'Parcel',
        scheduleLabel: currentSchedule.label,
        distanceKm: routeMetrics.km,
        total: activeFare,
        payment: paymentMode,
        driver,
        otp,
      });
      setIsConfirming(false);
    }, 650);
  };

  return (
    <div className="min-h-dvh bg-[#f2efe9] lg:flex lg:items-center lg:justify-center lg:bg-[#f6f5f3] lg:p-6">
      <div className="relative flex min-h-dvh w-full flex-col overflow-hidden bg-white shadow-[0_24px_70px_rgba(15,23,42,0.12)] lg:grid lg:h-[700px] lg:min-h-[700px] lg:max-w-[1040px] lg:grid-cols-12 lg:rounded-[2.25rem]">
        {/* ================= REAL MAP SECTION ================= */}
        <div className="relative h-[43dvh] min-h-[300px] w-full shrink-0 lg:col-span-7 lg:h-full">
          <RealRouteMap
            pickupCoords={pickupCoords || liveCoords}
            dropCoords={dropCoords}
            pickupLabel={pickupShort}
            dropLabel={dropShort}
            vehicleEmoji={activeVehicle.emoji}
            vehicleEtaMin={activeVehicle.etaMin + 2}
            onRouteCalculated={(metrics) => setRouteMetrics(metrics)}
            className="h-full w-full"
          />

          {/* Floating Top Route Summary Pill (Exact Mockup!) */}
          <div className="absolute top-[max(0.85rem,env(safe-area-inset-top))] right-4 left-4 z-20 flex items-center gap-2.5 rounded-full border border-white/80 bg-white/95 px-3 py-2.5 shadow-[0_10px_28px_rgba(15,23,42,0.14)] backdrop-blur-md lg:top-5 lg:right-5 lg:left-5">
            <button
              type="button"
              onClick={() => navigateTo('package')}
              aria-label="Back to package details"
              className="tap-scale flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-800 hover:bg-slate-100"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[13px] font-extrabold text-slate-900">
                <span className="truncate max-w-[44%]">{pickupShort}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#FF5613]" />
                <span className="truncate max-w-[46%]">{dropShort}</span>
              </div>
              <p className="text-[11px] font-semibold text-slate-500">
                {routeMetrics.km} km · {routeMetrics.durationMin} min
              </p>
            </div>
          </div>
        </div>

        {/* ================= CURVED WHITE VEHICLE SHEET ================= */}
        <div className="relative z-20 -mt-6 flex flex-1 flex-col justify-between rounded-t-[2rem] bg-white px-4 pt-3 pb-[max(1.1rem,env(safe-area-inset-bottom))] shadow-[0_-18px_50px_rgba(15,23,42,0.12)] sm:px-5 lg:col-span-5 lg:mt-0 lg:overflow-y-auto lg:rounded-none lg:px-6 lg:pt-6 lg:shadow-none">
          <div>
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200 lg:hidden" />

            <div className="text-center lg:text-left">
              <h1 className="text-[1.2rem] font-extrabold tracking-tight text-slate-950 lg:text-[1.35rem]">
                Choose a vehicle
              </h1>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                {bookingPackage?.weight || '5 – 20 kg'}{' '}
                {bookingPackage?.categoryLabel || 'Electronics'} • Best matches
              </p>
            </div>

            {/* Vehicle Options List */}
            <div className="mt-4 divide-y divide-slate-100">
              {matchedVehicles.map((veh, idx) => {
                const isSelected = veh.id === activeVehicle.id;
                const fare = computeFare(veh);
                const etaMin = veh.etaMin + (idx === 0 ? 2 : idx * 2 + 2);
                const arriveStr = formatArrivalClock(etaMin);
                const badge =
                  idx === 0
                    ? { label: '⚡ FASTEST', tone: 'solid' }
                    : idx === 1
                    ? { label: '💰 CHEAPER', tone: 'soft' }
                    : null;

                return (
                  <button
                    key={veh.id}
                    type="button"
                    onClick={() => setSelectedVehicleId(veh.id)}
                    className={`tap-scale flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-3 text-left transition-all ${
                      isSelected
                        ? 'my-1 border-[1.5px] border-[#141211] bg-[#fff7f2] shadow-[0_10px_24px_rgba(255,86,19,0.12)]'
                        : 'border-[1.5px] border-transparent hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={veh.image}
                        alt={veh.name}
                        className="h-12 w-14 shrink-0 object-contain mix-blend-multiply select-none"
                        draggable={false}
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[14px] font-extrabold text-slate-900">
                            {veh.name}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-500">
                            📦 {veh.capacity.replace('Up to ', '')}
                          </span>
                        </div>
                        <div className="text-[11px] font-medium text-slate-500">
                          {arriveStr} • {etaMin} min away
                        </div>
                        {badge && (
                          <span
                            className={`mt-1 inline-flex items-center rounded-md px-1.5 py-0.5 text-[9.5px] font-extrabold tracking-wide ${
                              badge.tone === 'solid'
                                ? 'bg-[#FF5613] text-white'
                                : 'bg-[#ffe8db] text-[#c23306]'
                            }`}
                          >
                            {badge.label}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <div className="text-[15.5px] font-extrabold text-slate-950">
                        ₹{fare}.00
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Row + Primary CTA + Schedule Button */}
          <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => setShowPaymentSheet(true)}
              className="tap-scale flex w-full items-center justify-between gap-2 rounded-xl px-1 py-1.5 text-left"
            >
              <span className="flex items-center gap-2.5 text-[13px] font-bold text-slate-800">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  {paymentMode === 'WALLET' ? (
                    <Wallet className="h-4 w-4" />
                  ) : (
                    <CreditCard className="h-4 w-4" />
                  )}
                </span>
                <span>{activePaymentLabel}</span>
              </span>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={isConfirming}
                onClick={handleConfirmBooking}
                className="tap-scale flex h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF5613] to-[#ff6b2b] text-[15px] font-extrabold text-white shadow-[0_12px_28px_rgba(255,86,19,0.34)] transition-all hover:brightness-105"
              >
                {isConfirming ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                    <span>Booking {activeVehicle.name}...</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 fill-white" />
                    <span>
                      Choose {activeVehicle.name} • ₹{activeFare}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowScheduleSheet(true)}
                aria-label="Schedule pickup time"
                className="tap-scale flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-xs hover:border-orange-300"
              >
                <Calendar className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Payment Picker Sheet */}
        {showPaymentSheet && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
            <div
              onClick={() => setShowPaymentSheet(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
            />
            <div className="animate-sheet-up relative w-full max-w-sm space-y-2.5 rounded-t-[2rem] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl">
              <h3 className="pb-1 text-base font-extrabold text-slate-900">Select Payment Mode</h3>
              {[
                { id: 'UPI', title: 'Pay Online (UPI / Card)', sub: 'GPay, PhonePe, Paytm, Cards' },
                { id: 'WALLET', title: `RideBasket Wallet (₹${walletBalance})`, sub: 'Instant 1-tap checkout' },
                { id: 'CASH', title: 'Cash on Delivery', sub: 'Pay at pickup or drop' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setPaymentMode(opt.id);
                    setShowPaymentSheet(false);
                    showToast(`Payment set to ${opt.title}`, 'info');
                  }}
                  className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left ${
                    paymentMode === opt.id
                      ? 'border-[#FF5613] bg-orange-50/70'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">{opt.title}</div>
                    <div className="text-xs text-slate-500">{opt.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Schedule Picker Sheet */}
        {showScheduleSheet && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
            <div
              onClick={() => setShowScheduleSheet(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
            />
            <div className="animate-sheet-up relative w-full max-w-sm space-y-2 rounded-t-[2rem] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl">
              <h3 className="pb-1 text-base font-extrabold text-slate-900">Schedule Pickup</h3>
              {SCHEDULE_OPTIONS.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => {
                    setScheduleSlot(slot.id);
                    setShowScheduleSheet(false);
                    showToast(`Scheduled: ${slot.label}`, 'info');
                  }}
                  className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left ${
                    scheduleSlot === slot.id
                      ? 'border-[#FF5613] bg-orange-50/70'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-sm font-extrabold text-slate-900">{slot.label}</span>
                  <span className="text-xs font-semibold text-slate-500">{slot.sub}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
