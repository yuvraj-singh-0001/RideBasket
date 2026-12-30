import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  Star,
  Zap,
} from 'lucide-react';
import { DRIVERS, VEHICLES } from '../data/logistics';
import { useApp } from '../context/AppContext';
import MatchingRadarMap from '../components/MatchingRadarMap';

const TRACK_STAGES = ['Arriving', 'Picked Up', 'On the Way', 'Delivered'];

function formatClock(addMin) {
  const d = new Date(Date.now() + addMin * 60000);
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, '0');
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m} ${ap}`;
}

export default function MatchingPartnerView() {
  const {
    activeAddress,
    pickupDraft,
    dropDraft,
    pickupCoords,
    liveCoords,
    bookingPackage,
    bookingReceiver,
    pendingBooking,
    profile,
    createOrder,
    navigateTo,
    showToast,
  } = useApp();

  const [step, setStep] = useState(0);
  const [progressPct, setProgressPct] = useState(28);
  const [cancelled, setCancelled] = useState(false);

  // Easy swipe / tap UP & DOWN bottom sheet
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const dragStartY = useRef(null);

  // Live driver tracking stats once accepted
  const [liveMeters, setLiveMeters] = useState(650);
  const [liveEtaMin, setLiveEtaMin] = useState(2);
  const [deliveryStage, setDeliveryStage] = useState(0);
  const savedOrderRef = useRef(false);

  const chosenDriver = useMemo(
    () => DRIVERS[Math.floor(Math.random() * DRIVERS.length)],
    []
  );
  const otpCode = useMemo(
    () => String(Math.floor(1000 + Math.random() * 9000)),
    []
  );
  const invoiceNo = useMemo(
    () => `RB-INV-${Math.floor(10000 + Math.random() * 90000)}`,
    []
  );

  const vehicle =
    VEHICLES.find((v) => v.id === pendingBooking?.vehicleId) || VEHICLES[0];

  const pickupFull =
    pendingBooking?.pickupText || pickupDraft || activeAddress?.short || 'Sainik Farm, New Delhi';
  const dropFull =
    pendingBooking?.dropText || dropDraft || 'Connaught Place, New Delhi';

  const pickupShort = pickupFull.split(',')[0].trim();
  const dropShort = dropFull.split(',')[0].trim();

  // Exact locked distance & duration passed straight from Choose a Vehicle!
  const fare = pendingBooking?.total || 99;
  const distanceKm = pendingBooking?.distanceKm || 14.2;
  const estTripMin = pendingBooking?.durationMin || Math.max(12, Math.round(distanceKm * 2.3));
  const pickupClock = useMemo(() => formatClock(Math.max(1, liveEtaMin)), [liveEtaMin]);
  const dropClock = useMemo(() => formatClock(Math.max(1, liveEtaMin) + estTripMin), [liveEtaMin, estTripMin]);

  const paymentLabel =
    pendingBooking?.payment === 'CASH'
      ? 'Cash on Delivery'
      : pendingBooking?.payment === 'WALLET'
      ? 'Paid via Wallet'
      : 'Paid Online';

  // Auto dispatch progression: radar -> partner accepted
  useEffect(() => {
    if (cancelled) return undefined;

    const t1 = setTimeout(() => {
      setProgressPct(68);
      setStep(1);
    }, 2400);

    const t2 = setTimeout(() => {
      setProgressPct(100);
      setStep(2);
      showToast(`Booking confirmed! ${chosenDriver.name} accepted.`);
    }, 4800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [cancelled, chosenDriver.name, showToast]);

  // Silently save order to My Orders when matched (no button needed!)
  useEffect(() => {
    if (step !== 2 || savedOrderRef.current) return;
    savedOrderRef.current = true;
    createOrder(
      {
        type: vehicle.category,
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        vehicleImage: vehicle.image,
        title: `${bookingPackage?.categoryLabel || 'Parcel'} · ${dropShort}`,
        pickupText: pickupFull,
        dropText: dropFull,
        receiverName: bookingReceiver?.name || 'Receiver',
        receiverPhone: bookingReceiver?.phone || '+91 98765 00112',
        parcelType: bookingPackage?.categoryLabel || 'Parcel',
        scheduleLabel: pendingBooking?.scheduleLabel || 'Now',
        distanceKm,
        total: fare,
        payment: pendingBooking?.payment || 'UPI',
        driver: chosenDriver,
        otp: otpCode,
      },
      { redirect: false }
    );
  }, [
    step,
    createOrder,
    vehicle.category,
    vehicle.id,
    vehicle.image,
    vehicle.name,
    bookingPackage?.categoryLabel,
    bookingReceiver?.name,
    bookingReceiver?.phone,
    chosenDriver,
    distanceKm,
    dropFull,
    dropShort,
    fare,
    otpCode,
    pendingBooking?.payment,
    pendingBooking?.scheduleLabel,
    pickupFull,
  ]);

  useEffect(() => {
    if (step !== 2) return;
    if (liveMeters <= 25 && deliveryStage === 0) {
      setDeliveryStage(1);
      showToast(`${chosenDriver.name} has arrived at pickup!`);
    }
  }, [step, liveMeters, deliveryStage, chosenDriver.name, showToast]);

  const handleCancel = () => {
    setCancelled(true);
    showToast('Request cancelled', 'info');
    navigateTo('booking');
  };

  // Opens WhatsApp directly to the Receiver's phone number with a crisp pre-formatted message!
  const handleShareWhatsApp = () => {
    const recName = bookingReceiver?.name || 'there';
    const cleanDigits = String(bookingReceiver?.phone || '').replace(/\D/g, '').slice(-10);
    const waTarget = cleanDigits.length === 10 ? `91${cleanDigits}` : '';

    const message = [
      `Hi ${recName}! 📦`,
      `Your RideBasket parcel is on the way!`,
      ``,
      `🚚 Vehicle: ${vehicle.name} (${chosenDriver.plate})`,
      `👨‍✈️ Partner: ${chosenDriver.name} (★ ${chosenDriver.rating})`,
      `📍 Pickup: ${pickupShort}`,
      `🏁 Drop: ${dropShort} (${distanceKm} km)`,
      `⏱ Est. Time: ~${estTripMin} min (Partner ${liveMeters <= 25 ? 'arrived' : `${liveMeters} m away`})`,
      `🔐 Delivery OTP: ${otpCode}`,
      `💰 Amount: ₹${fare} (${paymentLabel})`,
      ``,
      `Sent via RideBasket • Fast & Safe Logistics 🚀`,
    ].join('\n');

    const url = waTarget
      ? `https://wa.me/${waTarget}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
    showToast(
      waTarget ? `Opening WhatsApp for ${recName}...` : 'Opening WhatsApp...'
    );
  };

  // Generates & downloads a crisp professional RideBasket Invoice file
  const handleDownloadInvoice = () => {
    const dateStr = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
    const basePart = Math.round(fare * 0.85);
    const taxPart = Math.max(0, fare - basePart);

    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>RideBasket Invoice ${invoiceNo}</title>
<style>
  body { font-family: Arial, sans-serif; background: #f6f5f3; color: #111318; padding: 32px; }
  .card { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 18px; padding: 32px; border: 1px solid #e5e7eb; }
  .head { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #FF5613; padding-bottom: 16px; }
  .brand { font-size: 24px; font-weight: 800; }
  .brand span { color: #FF5613; }
  .meta { text-align: right; font-size: 12px; color: #64748b; }
  h3 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #94a3b8; margin: 20px 0 8px; }
  .row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; border-bottom: 1px solid #f1f5f9; }
  .total { font-size: 18px; font-weight: 800; color: #FF5613; border-bottom: none; padding-top: 12px; }
  .box { background: #f8fafc; border-radius: 12px; padding: 12px 16px; font-size: 13px; line-height: 1.6; }
  .foot { text-align: center; font-size: 11px; color: #94a3b8; margin-top: 24px; }
</style>
</head>
<body>
  <div class="card">
    <div class="head">
      <div class="brand">RideBasket<span>.</span></div>
      <div class="meta"><strong>${invoiceNo}</strong><br/>${dateStr}</div>
    </div>
    <h3>Delivery Route (${distanceKm} km · ~${estTripMin} min)</h3>
    <div class="box">
      <strong>Pickup:</strong> ${pickupFull}<br/>
      <strong>Drop:</strong> ${dropFull}
    </div>
    <h3>Order Details</h3>
    <div class="box">
      <strong>Sender:</strong> ${profile?.name || 'Customer'} (${profile?.phone || ''})<br/>
      <strong>Receiver:</strong> ${bookingReceiver?.name || 'Guest'} (${bookingReceiver?.phone ? '+91 ' + bookingReceiver.phone : 'N/A'})<br/>
      <strong>Vehicle:</strong> ${vehicle.name} · ${chosenDriver.plate}<br/>
      <strong>Partner:</strong> ${chosenDriver.name} (★ ${chosenDriver.rating})<br/>
      <strong>Package:</strong> ${bookingPackage?.categoryLabel || 'Parcel'} (${bookingPackage?.weight || 'Standard'})
    </div>
    <h3>Payment Summary</h3>
    <div class="row"><span>Delivery Fare (${distanceKm} km)</span><strong>₹${basePart}.00</strong></div>
    <div class="row"><span>GST &amp; Platform Care</span><strong>₹${taxPart}.00</strong></div>
    <div class="row total"><span>Total (${paymentLabel})</span><span>₹${fare}.00</span></div>
    <div class="foot">Thank you for choosing RideBasket Logistics · Support: support@ridebasket.app</div>
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${invoiceNo}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    showToast(`Invoice ${invoiceNo} downloaded!`);
  };

  const handleTouchStart = (e) => {
    dragStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (dragStartY.current === null) return;
    const dy = e.changedTouches[0].clientY - dragStartY.current;
    dragStartY.current = null;
    if (dy < -28) setSheetExpanded(true);
    if (dy > 28) setSheetExpanded(false);
  };

  const isMatched = step === 2;

  return (
    <div className="min-h-dvh bg-[#f2efe9] lg:flex lg:items-center lg:justify-center lg:bg-[#f6f5f3] lg:p-6">
      <div className="relative h-dvh w-full overflow-hidden bg-white shadow-[0_24px_70px_rgba(15,23,42,0.12)] lg:grid lg:h-[700px] lg:max-w-[1040px] lg:grid-cols-12 lg:rounded-[2.25rem]">
        {/* ================= REAL MAP ================= */}
        <div
          className={`relative w-full transition-all duration-300 lg:col-span-7 lg:h-full ${
            isMatched ? (sheetExpanded ? 'h-[30dvh]' : 'h-[52dvh]') : 'h-[51dvh]'
          }`}
        >
          <MatchingRadarMap
            pickupCoords={pickupCoords || liveCoords}
            pickupLabel={pickupShort}
            vehicleImage={vehicle.image}
            driverName={chosenDriver.name}
            driverPhone={chosenDriver.phone}
            isMatched={isMatched}
            matchedPartnerIdx={0}
            liveEtaMin={liveEtaMin}
            liveMeters={liveMeters}
            onProgressUpdate={({ meters, etaMin }) => {
              setLiveMeters(meters);
              setLiveEtaMin(etaMin);
            }}
            className="h-full w-full"
          />

          {/* Top Floating Dark Status Pill + Back to Home */}
          <div className="absolute top-[max(0.85rem,env(safe-area-inset-top))] right-4 left-4 z-[450] flex items-center gap-2 lg:top-5">
            {isMatched && (
              <button
                type="button"
                onClick={() => navigateTo('home')}
                aria-label="Go to Home"
                className="tap-scale flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_8px_22px_rgba(15,23,42,0.18)]"
              >
                <ArrowLeft className="h-4.5 w-4.5" />
              </button>
            )}

            <div className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[#141211]/95 px-4 py-2.5 text-white shadow-[0_12px_30px_rgba(0,0,0,0.28)] backdrop-blur-md">
              <img
                src="/mainlogo.png"
                alt="RideBasket"
                className="h-6 w-auto shrink-0 object-contain select-none"
                draggable={false}
              />
              <span className="truncate text-[12px] font-extrabold tracking-tight sm:text-[12.5px]">
                {isMatched
                  ? liveMeters <= 25
                    ? `Partner arrived at ${pickupShort}!`
                    : `Arriving in ${liveEtaMin} min • ${liveMeters} m ⚡`
                  : `Finding your ${vehicle.name} • 4 partners nearby`}
              </span>
            </div>
          </div>
        </div>

        {/* ================= EASY UP & DOWN WHITE SHEET ================= */}
        <div
          className={`relative z-20 -mt-6 flex flex-col overflow-hidden rounded-t-[2rem] bg-white shadow-[0_-18px_50px_rgba(15,23,42,0.14)] transition-all duration-300 lg:col-span-5 lg:mt-0 lg:h-full lg:rounded-none lg:shadow-none ${
            isMatched
              ? sheetExpanded
                ? 'h-[calc(70dvh+1.5rem)]'
                : 'h-[calc(48dvh+1.5rem)]'
              : 'h-[calc(49dvh+1.5rem)]'
          }`}
        >
          {/* Easy Swipe / Tap Handle Bar (UP & DOWN!) */}
          <button
            type="button"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={() => isMatched && setSheetExpanded((v) => !v)}
            aria-label={sheetExpanded ? 'Show map' : 'Show details'}
            className="flex w-full shrink-0 flex-col items-center gap-1 pt-2.5 pb-1.5 lg:hidden"
          >
            <span className="h-1 w-11 rounded-full bg-slate-200" />
            {isMatched && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-slate-400">
                {sheetExpanded ? (
                  <>
                    <ChevronDown className="h-3 w-3" /> Tap or swipe down for map
                  </>
                ) : (
                  <>
                    <ChevronUp className="h-3 w-3" /> Swipe up for route &amp; invoice
                  </>
                )}
              </span>
            )}
          </button>

          <div className="flex-1 overflow-y-auto px-5 pt-1 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:px-6 lg:pt-6">
            {!isMatched ? (
              /* -------- PHASE A: SEARCHING RADAR -------- */
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#FF5613] via-orange-400 to-[#ff8145] transition-all duration-[2000ms] ease-out"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  <div className="mt-4 text-center">
                    <h1 className="text-[1.25rem] font-extrabold tracking-tight text-slate-950">
                      Matching your RideBasket Partner
                    </h1>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      Usually takes less than 15 seconds
                      <Zap className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    </p>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                      <span className="text-[13px] font-bold text-slate-900">
                        Booking &amp; ₹{fare} fare confirmed
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      {step >= 1 ? (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white animate-verify-pop">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                      ) : (
                        <Loader2 className="h-5 w-5 shrink-0 animate-spin text-[#FF5613]" />
                      )}
                      <span className="text-[13px] font-bold text-slate-800">
                        Alerting 4 nearby {vehicle.name}s within 1.5 km...
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      {step === 1 ? (
                        <Loader2 className="h-5 w-5 shrink-0 animate-spin text-[#FF5613]" />
                      ) : (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-slate-200 bg-slate-50">
                          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                        </span>
                      )}
                      <span
                        className={`text-[13px] ${
                          step === 1 ? 'font-semibold text-slate-800' : 'font-medium text-slate-400'
                        }`}
                      >
                        Generating your secure Pickup OTP
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/90 px-3.5 py-3">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="h-10 w-12 shrink-0 object-contain mix-blend-multiply"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-extrabold text-slate-900">
                        {pickupShort} → {dropShort} ({distanceKm} km)
                      </div>
                      <div className="truncate text-[11.5px] font-medium text-slate-500">
                        Receiver: {bookingReceiver?.name || 'Guest'} • {paymentLabel} • ₹{fare}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="tap-scale w-full rounded-2xl bg-slate-100 py-3.5 text-[14px] font-extrabold text-rose-600 transition-colors hover:bg-rose-50"
                >
                  Cancel Request
                </button>
              </div>
            ) : (
              /* -------- PHASE B: CLEAN, UNCLUTTERED LIVE TRACKING SHEET -------- */
              <div className="space-y-4 animate-pop-in">
                {/* Glowing Dark Pickup OTP Card */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border-[1.5px] border-[#FF5613] bg-[#110e0c] px-4 py-3.5 text-white shadow-[0_12px_30px_rgba(255,86,19,0.22)]">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#FF5613]">
                      Pickup OTP
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-white/70">
                      Share with partner at pickup
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {otpCode.split('').map((digit, i) => (
                      <span
                        key={i}
                        className="flex h-10 w-8 items-center justify-center rounded-lg bg-white text-lg font-extrabold text-slate-950 shadow-sm"
                      >
                        {digit}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Partner Driver Card */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-3.5 py-3 shadow-[0_6px_20px_rgba(15,23,42,0.05)]">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-100 to-amber-50 text-lg font-extrabold text-[#ea4508] ring-2 ring-orange-200">
                      {chosenDriver.name.charAt(0)}
                      <BadgeCheck className="absolute -right-0.5 -bottom-0.5 h-4.5 w-4.5 fill-emerald-500 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-[15px] font-extrabold text-slate-950">
                        {chosenDriver.name}
                      </div>
                      <div className="flex items-center gap-1 text-[11.5px] font-semibold text-slate-600">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-slate-900">{chosenDriver.rating}</span>
                        <span className="text-slate-400">({chosenDriver.trips})</span>
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-slate-500">
                        <span>{vehicle.name}</span>
                        <span>•</span>
                        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10.5px] font-extrabold text-slate-800">
                          {chosenDriver.plate}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={`tel:${chosenDriver.phone}`}
                      aria-label="Call driver"
                      className="tap-scale flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5613] text-white shadow-[0_6px_16px_rgba(255,86,19,0.35)]"
                    >
                      <Phone className="h-4.5 w-4.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleShareWhatsApp}
                      aria-label="Message on WhatsApp"
                      className="tap-scale flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
                    >
                      <MessageSquare className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Live 4-Stage Status Stepper */}
                <div className="px-1 pt-1">
                  <div className="relative flex items-center justify-between">
                    <div className="absolute top-[9px] right-4 left-4 h-[2px] bg-slate-200" />
                    {TRACK_STAGES.map((label, idx) => {
                      const active = idx === deliveryStage;
                      const done = idx < deliveryStage;
                      return (
                        <div key={label} className="relative z-10 flex flex-col items-center gap-1.5">
                          <span
                            className={`flex h-4.5 w-4.5 items-center justify-center rounded-full border-2 transition-all ${
                              active
                                ? 'border-orange-200 bg-[#FF5613] ring-4 ring-orange-100'
                                : done
                                ? 'border-emerald-500 bg-emerald-500 text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {done && <Check className="h-2.5 w-2.5 stroke-[3.5]" />}
                          </span>
                          <span
                            className={`text-[10.5px] ${
                              active || done
                                ? 'font-extrabold text-slate-900'
                                : 'font-semibold text-slate-400'
                            }`}
                          >
                            {label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Compact Drop + WhatsApp Live Share Card */}
                <div className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/90">
                  <div className="flex items-center gap-2 px-3.5 py-2.5 text-[12px]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                    <span className="truncate font-bold text-slate-800">
                      Drop: {dropShort} ({distanceKm} km) • Receiver: {bookingReceiver?.name || 'Guest'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5 text-[12px]">
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-900">
                      ₹{fare} • {paymentLabel}
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-emerald-500 text-white">
                        <Check className="h-2.5 w-2.5 stroke-[3.5]" />
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={handleShareWhatsApp}
                      className="inline-flex items-center gap-0.5 font-extrabold text-[#FF5613] hover:underline"
                    >
                      Share Live Tracking
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Clean Expanded Section: Route + Invoice Download + Cancel */}
                <div className="space-y-3 pt-1">
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        Trip Route
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#ea4508]">
                        <Clock className="h-3 w-3" /> {distanceKm} km • ~{estTripMin} min
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <div className="flex flex-col items-center py-1">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
                        <span className="my-1 flex-1 border-l-2 border-dashed border-slate-200" />
                        <span className="h-2.5 w-2.5 rounded-sm bg-[#FF5613]" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 text-xs font-extrabold text-slate-900">
                            {pickupFull}
                          </div>
                          <span className="shrink-0 text-[11px] font-bold text-emerald-700">
                            {pickupClock}
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 text-xs font-extrabold text-slate-900">
                            {dropFull}
                          </div>
                          <span className="shrink-0 text-[11px] font-bold text-slate-500">
                            ~{dropClock}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Clean Action Pair: Download Invoice & Cancel */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadInvoice}
                      className="tap-scale flex items-center justify-center gap-2 rounded-2xl bg-[#110e0c] py-3.5 text-xs font-extrabold text-white shadow-sm hover:bg-neutral-800"
                    >
                      <Download className="h-4 w-4 text-[#FF5613]" />
                      Download Invoice
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="tap-scale rounded-2xl bg-slate-100 py-3.5 text-xs font-extrabold text-rose-600 hover:bg-rose-50"
                    >
                      Cancel Delivery
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
