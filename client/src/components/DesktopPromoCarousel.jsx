import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Package,
  Radio,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
  Zap,
} from 'lucide-react';
import { PROMO_BANNERS } from '../data/logistics';
import { useApp } from '../context/AppContext';

// Strictly Desktop 5-slide campaign deck (leaves Mobile PROMO_BANNERS 100% untouched!)
const DESKTOP_SLIDES = [
  {
    ...PROMO_BANNERS[0],
    id: 'd1',
    eyebrow: 'BIKE COURIER',
    offerTag: 'FLAT 20% OFF',
    headline: 'Send parcels across\nthe city in 30 mins.',
    description:
      'Instant Bike Courier pickup for urgent documents, keys, tiffin boxes, and small parcels — with live GPS tracking and OTP-verified handover.',
    specs: [
      { icon: Clock, label: '4 min pickup' },
      { icon: Package, label: 'Up to 20 kg' },
      { icon: ShieldCheck, label: 'OTP safe' },
    ],
    footnote: 'Max ₹120 discount on your first delivery',
    image: '/promo-bike-boxes.jpg',
    stageTheme: 'orange',
  },
  {
    ...PROMO_BANNERS[1],
    id: 'd2',
    eyebrow: 'EV SCOOTER',
    offerTag: 'SAVE ₹30 TODAY',
    headline: 'Silent, eco-friendly\nEV courier rides.',
    description:
      'Lowest city parcel rates with zero emissions. Ideal for daily shop deliveries, boutique orders, food boxes, and intra-city errands.',
    specs: [
      { icon: Zap, label: 'Zero emission' },
      { icon: Package, label: 'Up to 20 kg' },
      { icon: Clock, label: '5 min pickup' },
    ],
    footnote: 'Instant ₹30 off applied at checkout',
    image: '/promo-ev-boxes.jpg',
    stageTheme: 'orange',
  },
  {
    ...PROMO_BANNERS[2],
    id: 'd3',
    eyebrow: '3-WHEELER CARGO',
    offerTag: 'FLAT ₹100 OFF',
    headline: 'Move cartons &\nshop stock faster.',
    description:
      'Spacious 3-Wheeler cargo autos built for wholesale restocking, appliances, hardware supplies, and retail store deliveries across town.',
    specs: [
      { icon: Package, label: 'Up to 500 kg' },
      { icon: Truck, label: '5.5 × 4.5 ft bed' },
      { icon: ShieldCheck, label: 'Live route map' },
    ],
    footnote: 'Best for markets, D2C & local businesses',
    image: '/promo-auto-cargo.jpg',
    stageTheme: 'orange',
  },
  {
    ...PROMO_BANNERS[3],
    id: 'd4',
    eyebrow: 'MINI-TRUCK',
    offerTag: 'SAVE ₹150 NOW',
    headline: 'Shift homes & heavy\nloads with zero stress.',
    description:
      'Book reliable Mini-Trucks for apartment shifting, furniture moves, and bulk commercial cargo — transparent per-km rates with instant invoices.',
    specs: [
      { icon: Truck, label: 'Up to 1,000 kg' },
      { icon: Package, label: '7 × 4.8 ft bed' },
      { icon: ShieldCheck, label: 'Digital invoice' },
    ],
    footnote: 'Door-to-door pickup · Pay online or COD',
    image: '/promo-truck-cargo.jpg',
    stageTheme: 'orange',
  },
  {
    id: 'd5',
    eyebrow: 'OTP-SAFE EXPRESS',
    offerTag: '100% VERIFIED',
    headline: 'Zero-risk handover\nwith live GPS tracking.',
    description:
      'Every parcel and truck booking comes with a unique 4-digit Pickup OTP, verified delivery partner, real-time map link for receivers, and instant digital invoice.',
    cta: 'Book safely',
    vehicleId: 'ev',
    mode: 'parcel',
    code: 'FIRST20',
    specs: [
      { icon: ShieldCheck, label: '4-Digit OTP' },
      { icon: Radio, label: 'Live GPS link' },
      { icon: Check, label: 'Verified riders' },
    ],
    footnote: 'Share live tracking on WhatsApp in one tap',
    image: '/auth-hero.jpg',
    stageTheme: 'dark',
  },
];

const COUNT = DESKTOP_SLIDES.length; // 5
const TRANSITION_MS = 720;

// True infinite clone-free conveyor:
// Outgoing slide glides smoothly 0% -> -100% (or +100%), while incoming slide
// glides simultaneously +100% -> 0% (or -100%). Zero clones, zero snap-back,
// zero blank/black frames even after looping 05 -> 01 hundreds of times!
export default function DesktopPromoCarousel() {
  const { openBooking, showToast } = useApp();

  // active: currently visible index
  // leaving: index sliding out during transition (or null when settled)
  // dir: 1 = moving leftwards (next comes from right), -1 = moving rightwards (prev comes from left)
  // animate: flips true on the frame after mount so incoming starts off-stage then slides to 0%
  const [deck, setDeck] = useState({
    active: 0,
    leaving: null,
    dir: 1,
    animate: false,
  });
  const [copiedCode, setCopiedCode] = useState(null);

  const deckRef = useRef(deck);
  deckRef.current = deck;
  const isMovingRef = useRef(false);
  const rafRef = useRef(null);
  const settleTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  const triggerSlide = useCallback((nextIdx, dir) => {
    const safeNext = ((nextIdx % COUNT) + COUNT) % COUNT;
    const currActive = deckRef.current.active;
    if (isMovingRef.current || safeNext === currActive) return;

    isMovingRef.current = true;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (settleTimerRef.current) clearTimeout(settleTimerRef.current);

    // Step 1: place incoming at ±100% and outgoing at 0% with transition OFF
    setDeck({ active: safeNext, leaving: currActive, dir, animate: false });

    // Step 2: on next paint frame, flip animate=true so BOTH slide together smoothly
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        setDeck((prev) => ({ ...prev, animate: true }));
      });
    });

    // Step 3: cleanly unmount leaving layer once glide finishes
    settleTimerRef.current = setTimeout(() => {
      isMovingRef.current = false;
      setDeck((prev) => ({ ...prev, leaving: null, animate: false }));
    }, TRANSITION_MS + 60);
  }, []);

  const stepSlide = useCallback(
    (delta) => {
      const next = (deckRef.current.active + delta + COUNT) % COUNT;
      triggerSlide(next, delta >= 0 ? 1 : -1);
    },
    [triggerSlide]
  );

  const goToSlide = useCallback(
    (targetIdx) => {
      const curr = deckRef.current.active;
      if (targetIdx === curr) return;
      // Pick shortest natural direction cleanly (wrap 05 -> 01 continues forward!)
      let dir = targetIdx > curr ? 1 : -1;
      if (curr === COUNT - 1 && targetIdx === 0) dir = 1;
      if (curr === 0 && targetIdx === COUNT - 1) dir = -1;
      triggerSlide(targetIdx, dir);
    },
    [triggerSlide]
  );

  useEffect(() => {
    const onVisibility = () => {
      if (!document.hidden) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        isMovingRef.current = false;
        setDeck((prev) => ({ ...prev, leaving: null, animate: false }));
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Continuous seamless auto-slide (always runs even if mouse cursor rests over banner!)
  useEffect(() => {
    isMovingRef.current = false;
    const id = setInterval(() => {
      stepSlide(1);
    }, 3500);
    return () => {
      clearInterval(id);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      isMovingRef.current = false;
    };
  }, [stepSlide]);

  const handleCopyCode = (e, code) => {
    e.stopPropagation();
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    showToast(`Promo code ${code} copied!`, 'success');
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section
      aria-label="Exclusive delivery offers and promotions"
      className="w-full pt-14"
    >
      {/* Full Edge-to-Edge Viewport-Width Infinite Conveyor Banner */}
      <div className="group relative h-[410px] w-full overflow-hidden bg-[#110e0c] xl:h-[450px]">
        {DESKTOP_SLIDES.map((banner, idx) => {
          const isActive = idx === deck.active;
          const isLeaving = idx === deck.leaving;
          const isDarkStage = banner.stageTheme === 'dark';
          const isCopied = copiedCode === banner.code;

          // Compute exact position & transition per layer
          let translateX = '100%';
          let zClass = 'z-0 pointer-events-none opacity-0';
          let transitionStyle = 'none';

          if (isActive) {
            zClass = 'z-20 opacity-100';
            if (deck.leaving !== null) {
              // Transitioning IN
              translateX = deck.animate ? '0%' : `${deck.dir * 100}%`;
              transitionStyle = deck.animate
                ? `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
                : 'none';
            } else {
              // Resting settled in view
              translateX = '0%';
              transitionStyle = 'none';
            }
          } else if (isLeaving) {
            // Transitioning OUT simultaneously with incoming slide
            zClass = 'z-10 opacity-100 pointer-events-none';
            translateX = deck.animate ? `${-deck.dir * 100}%` : '0%';
            transitionStyle = deck.animate
              ? `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
              : 'none';
          }

          return (
            <div
              key={banner.id}
              onClick={() =>
                openBooking({
                  mode: banner.mode,
                  vehicleId: banner.vehicleId,
                  promo: banner.code,
                })
              }
              role="button"
              tabIndex={isActive ? 0 : -1}
              aria-hidden={!isActive}
              onKeyDown={(e) =>
                e.key === 'Enter' &&
                openBooking({
                  mode: banner.mode,
                  vehicleId: banner.vehicleId,
                  promo: banner.code,
                })
              }
              className={`absolute inset-0 h-full w-full cursor-pointer overflow-hidden will-change-transform ${zClass}`}
              style={{
                transform: `translate3d(${translateX}, 0, 0)`,
                transition: transitionStyle,
              }}
            >
              {/* Full-bleed edge-to-edge two-tone backdrop */}
              <div aria-hidden="true" className="absolute inset-0 grid grid-cols-12">
                <div className="col-span-7 bg-[#110e0c]" />
                <div
                  className={`col-span-5 ${
                    isDarkStage ? 'bg-[#110e0c]' : 'bg-[#FF5613]'
                  }`}
                />
              </div>

              {/* Centered Inner Editorial Content aligned cleanly across all screen widths */}
              <div className="relative z-10 mx-auto grid h-full max-w-[1440px] grid-cols-12 items-stretch">
                {/* Left Dark Copy Panel with Signature Diagonal Edge */}
                <div className="relative z-10 col-span-7 flex flex-col justify-between py-11 pl-16 pr-10 text-white xl:py-14 xl:pl-24 xl:pr-14">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-16 -right-16 bg-[#110e0c]"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 84% 100%, 0 100%)' }}
                  />
                  {isDarkStage && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -right-18 w-5 bg-[#FF5613]/90"
                      style={{ clipPath: 'polygon(40% 0, 100% 0, 20% 100%, 0 100%)' }}
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -left-10 h-80 w-80 rounded-full bg-[#FF5613]/15 blur-3xl"
                  />

                  {/* Top Offer Badges */}
                  <div className="relative z-10 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-300 ring-1 ring-white/10">
                      <Sparkles className="h-3.5 w-3.5 text-[#FF5613]" />
                      {banner.eyebrow}
                    </span>
                    {banner.offerTag && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FF5613] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(255,86,19,0.4)]">
                        <Tag className="h-3 w-3" />
                        {banner.offerTag}
                      </span>
                    )}
                  </div>

                  {/* Bold Headline + Description + Delivery Spec Chips */}
                  <div className="relative z-10 max-w-xl space-y-4">
                    <h2 className="whitespace-pre-line text-[2.45rem] font-extrabold leading-[1.06] tracking-tight text-white xl:text-[3rem]">
                      {banner.headline}
                    </h2>
                    <p className="max-w-lg text-[15px] font-medium leading-relaxed text-white/75 xl:text-base">
                      {banner.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      {banner.specs.map((spec) => {
                        const SpecIcon = spec.icon;
                        return (
                          <span
                            key={spec.label}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.08] px-3.5 py-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/10"
                          >
                            <SpecIcon className="h-3.5 w-3.5 text-[#FF5613]" />
                            {spec.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* CTA + Click-to-Copy Promo Code */}
                  <div className="relative z-10 flex flex-wrap items-center gap-4 pt-1">
                    <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-sm font-extrabold text-[#110e0c] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-colors hover:bg-orange-50 hover:text-[#FF5613]">
                      {banner.cta}
                      <ArrowRight className="h-4 w-4 stroke-[2.6]" />
                    </span>

                    <button
                      type="button"
                      onClick={(e) => handleCopyCode(e, banner.code)}
                      className="inline-flex items-center gap-2 rounded-2xl border border-dashed border-orange-400/60 bg-[#FF5613]/12 px-4 py-3 text-xs font-extrabold tracking-wider text-orange-200 transition-colors hover:border-orange-300 hover:bg-[#FF5613]/20 hover:text-white"
                      title={`Copy promo code ${banner.code}`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                        Code:
                      </span>
                      <span className="text-sm text-white">{banner.code}</span>
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-orange-300" />
                      )}
                    </button>

                    {banner.footnote && (
                      <span className="hidden text-xs font-medium text-white/50 xl:inline">
                        {banner.footnote}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right Full-Height 3D Studio Artwork Stage */}
                <div
                  className={`relative col-span-5 flex items-center justify-center overflow-hidden ${
                    isDarkStage ? 'bg-[#110e0c]' : 'bg-[#FF5613]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${
                      isDarkStage
                        ? 'bg-[radial-gradient(circle_at_60%_50%,rgba(255,86,19,0.24),transparent_65%)]'
                        : 'bg-[radial-gradient(circle_at_50%_48%,rgba(255,255,255,0.22),transparent_64%)]'
                    }`}
                  />
                  <img
                    src={banner.image}
                    alt={`${banner.eyebrow} — ${banner.offerTag}`}
                    loading="eager"
                    decoding="sync"
                    draggable={false}
                    className={`relative z-10 h-full w-full select-none object-cover ${
                      isDarkStage
                        ? 'scale-[1.18] object-[74%_center]'
                        : 'scale-[1.06] object-center'
                    }`}
                  />
                </div>
              </div>
            </div>
          );
        })}

        {/* Clean Edge Navigation Arrows */}
        <button
          type="button"
          aria-label="Previous offer"
          onClick={(e) => {
            e.stopPropagation();
            stepSlide(-1);
          }}
          className="absolute left-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#110e0c]/60 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-[#FF5613] hover:bg-[#FF5613]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          aria-label="Next offer"
          onClick={(e) => {
            e.stopPropagation();
            stepSlide(1);
          }}
          className="absolute right-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#110e0c]/60 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-[#FF5613] hover:bg-[#FF5613]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Smooth Pill Dots (No harsh rewind jump on loop 05 -> 01!) */}
      <div className="flex items-center justify-center gap-2 pt-5">
        {DESKTOP_SLIDES.map((s, i) => {
          const isCurrent = i === deck.active;
          return (
            <button
              key={s.id}
              type="button"
              aria-label={`Show offer ${i + 1}: ${s.eyebrow}`}
              onClick={() => goToSlide(i)}
              className={`h-2 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isCurrent
                  ? 'w-8 bg-[#FF5613]'
                  : 'w-2 bg-slate-200 hover:bg-slate-300'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
