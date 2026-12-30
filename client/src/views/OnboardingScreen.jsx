import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

const SLIDES = {
  en: [
    {
      title: 'Send Anything,',
      titleLine2: 'Anywhere in Minutes',
      desc: 'Bikes, EV Scooters, 3-Wheelers & Mini-Trucks at your doorstep with live OTP tracking.',
    },
    {
      title: 'Fresh Groceries,',
      titleLine2: 'Delivered in 10 Mins',
      desc: 'Farm-fresh produce, dairy, bakery & daily essentials chilled straight from your nearby hub.',
    },
    {
      title: 'Instant City Rides,',
      titleLine2: 'Upfront Fair Fares',
      desc: 'Book RB Bike, Auto, or AC Cab with verified captains arriving in under 3 minutes.',
    },
  ],
  hi: [
    {
      title: 'कुछ भी भेजें,',
      titleLine2: 'कहीं भी मिनटों में',
      desc: 'बाइक, ईवी स्कूटर, 3-व्हीलर और मिनी-ट्रक आपके दरवाज़े पर, लाइव OTP ट्रैकिंग के साथ।',
    },
    {
      title: 'ताज़ा ग्रोसरी,',
      titleLine2: 'सिर्फ 10 मिनट में',
      desc: 'ताज़े फल, सब्ज़ियाँ, दूध, बेकरी और रोज़मर्रा का सामान सीधे नज़दीकी हब से।',
    },
    {
      title: 'तुरंत सिटी राइड,',
      titleLine2: 'सही और साफ़ किराया',
      desc: 'RB बाइक, ऑटो या एसी कैब बुक करें — वेरिफ़ाइड कैप्टन सिर्फ 3 मिनट में आपके पास।',
    },
  ],
};

const DOT_SLOTS = [
  { left: 0, width: 26, dotLeft: 10 },
  { left: 19, width: 26, dotLeft: 29 },
  { left: 38, width: 26, dotLeft: 48 },
];

export default function OnboardingScreen({ onGetStarted, lang: controlledLang, onChangeLang, className = '' }) {
  const [localLang, setLocalLang] = useState('en');
  const lang = controlledLang || localLang;
  const setLang = onChangeLang || setLocalLang;
  const [activeSlide, setActiveSlide] = useState(0);
  const [wormStyle, setWormStyle] = useState({
    left: DOT_SLOTS[0].left,
    width: DOT_SLOTS[0].width,
  });
  const [leaving, setLeaving] = useState(false);
  const prevSlideRef = useRef(0);
  const wormTimerRef = useRef(null);
  const touchStartX = useRef(null);

  const slides = SLIDES[lang];
  const current = slides[activeSlide];
  const isHindi = lang === 'hi';

  const goToSlide = (nextIdx) => {
    if (nextIdx === activeSlide) return;
    const prevIdx = prevSlideRef.current;
    prevSlideRef.current = nextIdx;
    setActiveSlide(nextIdx);

    const from = DOT_SLOTS[prevIdx];
    const to = DOT_SLOTS[nextIdx];
    const stretchLeft = Math.min(from.left, to.left);
    const stretchRight = Math.max(from.left + from.width, to.left + to.width);

    if (wormTimerRef.current) clearTimeout(wormTimerRef.current);

    // Phase 1: Stretch like a rubber band to grab the next dot first!
    setWormStyle({ left: stretchLeft, width: stretchRight - stretchLeft });

    // Phase 2: Trailing end smoothly pulls/snaps into the target pill!
    wormTimerRef.current = setTimeout(() => {
      setWormStyle({ left: to.left, width: to.width });
    }, 230);
  };

  useEffect(() => {
    return () => {
      if (wormTimerRef.current) clearTimeout(wormTimerRef.current);
    };
  }, []);

  // Auto-slide smoothly every 4 seconds (resets cleanly when user taps a dot or swipes)
  useEffect(() => {
    const timer = setInterval(() => {
      goToSlide((activeSlide + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeSlide, slides.length]);

  const handleGetStarted = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => {
      onGetStarted?.();
    }, 320);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0 && activeSlide < slides.length - 1) {
      goToSlide(activeSlide + 1);
    } else if (delta > 0 && activeSlide > 0) {
      goToSlide(activeSlide - 1);
    }
  };

  const tagline = isHindi
    ? 'तेज़ • सुरक्षित • स्मार्ट लॉजिस्टिक्स'
    : 'FAST • SAFE • SMART LOGISTICS';

  const ctaLabel = isHindi ? 'शुरू करें' : 'Get Started';
  const trustLabel = isHindi
    ? '10,000+ बिज़नेस और यूज़र्स का भरोसा'
    : 'Trusted by 10,000+ Businesses & Senders';

  return (
    <div
      style={isHindi ? { fontFamily: '"Noto Sans Devanagari", "Plus Jakarta Sans", sans-serif' } : undefined}
      className={`min-h-dvh w-full bg-white text-slate-900 transition-all duration-300 lg:flex lg:items-center lg:justify-center lg:bg-[#f6f5f3] lg:p-8 ${
        leaving ? 'scale-[0.985] opacity-0' : 'opacity-100'
      } ${className}`}
    >
      {/* Mobile full-screen native layout / Desktop refined split card */}
      <div className="relative flex min-h-dvh w-full flex-col justify-between bg-white px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:min-h-[620px] lg:max-w-5xl lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:rounded-[2.5rem] lg:border lg:border-slate-200/80 lg:p-12 lg:shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
        {/* Top-right clean Language Toggle: English | हिंदी (no icon) */}
        <div
          role="group"
          aria-label="Choose language"
          className="absolute top-[max(1rem,env(safe-area-inset-top))] right-5 z-20 inline-flex items-center gap-0.5 rounded-full border border-slate-200 bg-slate-50 p-1 shadow-xs lg:top-7 lg:right-7"
        >
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`tap-scale rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
              lang === 'en'
                ? 'bg-[#111318] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`tap-scale rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
              lang === 'hi'
                ? 'bg-[#FF5613] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            हिंदी
          </button>
        </div>

        {/* Left Column on Desktop / Main Flow on Mobile */}
        <div className="flex flex-1 flex-col items-center justify-between lg:col-span-6 lg:h-full lg:items-start lg:justify-center lg:text-left">
          {/* Pure cardless PNG Logo + RideBasket. wordmark + tagline ONLY */}
          <div className="mt-14 flex flex-col items-center text-center lg:mt-0 lg:items-start lg:text-left">
            <img
              src="/mainlogo-dark.png"
              alt="RideBasket logo"
              className="h-14 w-auto object-contain select-none lg:h-16"
              draggable={false}
            />

            <h1 className="mt-2.5 text-[2rem] font-extrabold leading-none tracking-tight text-[#111318] lg:text-[2.5rem]">
              RideBasket<span className="text-[#FF5613]">.</span>
            </h1>
            <p className={`mt-2 text-[11px] font-semibold text-slate-400 lg:text-xs ${isHindi ? 'tracking-normal' : 'tracking-[0.14em]'}`}>
              {tagline}
            </p>
          </div>

          {/* Mobile Isometric Illustration */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="my-4 flex w-full flex-1 items-center justify-center lg:hidden"
          >
            <img
              src="/onboarding-logistics.jpg"
              alt="RideBasket delivery scooter and mini-truck"
              className="max-h-[300px] w-full max-w-[360px] object-contain mix-blend-multiply select-none"
              draggable={false}
            />
          </div>

          {/* Headline + Description + Pagination Dots */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="w-full text-center lg:mt-8 lg:text-left"
          >
            <div key={`${lang}-${activeSlide}`} className="animate-slide-text-in min-h-[116px] lg:min-h-[132px]">
              <h2 className={`font-extrabold tracking-tight text-[#111318] ${isHindi ? 'text-[1.5rem] leading-[1.32] lg:text-[1.95rem]' : 'text-[1.6rem] leading-[1.18] lg:text-[2.1rem]'}`}>
                {current.title}
                <br />
                {current.titleLine2}
              </h2>
              <p className="mx-auto mt-2.5 max-w-[320px] text-[13.5px] font-medium leading-relaxed text-slate-500 lg:mx-0 lg:max-w-md lg:text-[15px]">
                {current.desc}
              </p>
            </div>

            {/* Elastic Rubber-Band Worm Pagination Indicator */}
            <div className="mt-4 flex items-center justify-center lg:justify-start">
              <div className="relative h-2.5 w-[64px]">
                {/* Stationary background dots */}
                {DOT_SLOTS.map((slot, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => goToSlide(idx)}
                    style={{ left: `${slot.dotLeft}px` }}
                    className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-slate-200 transition-colors hover:bg-slate-300"
                  />
                ))}

                {/* Active stretching rubber-band worm pill */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#FF5613]"
                  style={{
                    left: `${wormStyle.left}px`,
                    width: `${wormStyle.width}px`,
                    transition:
                      'left 260ms cubic-bezier(0.32, 1.28, 0.56, 1), width 260ms cubic-bezier(0.32, 1.28, 0.56, 1)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Primary CTA Button + Trust Footer */}
          <div className="mt-6 w-full space-y-3.5 lg:mt-8 lg:max-w-sm">
            <button
              type="button"
              onClick={handleGetStarted}
              className="tap-scale flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF5613] to-[#ff6a2b] py-4 text-[15px] font-extrabold text-white shadow-[0_12px_28px_rgba(255,86,19,0.34)] transition-all hover:brightness-105"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4.5 w-4.5 stroke-[2.6]" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11.5px] font-semibold text-slate-400 lg:justify-start">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span>{trustLabel}</span>
            </div>
          </div>
        </div>

        {/* Desktop Right Column Illustration */}
        <div className="hidden lg:col-span-6 lg:flex lg:items-center lg:justify-center">
          <div className="relative flex w-full items-center justify-center rounded-[2rem] bg-gradient-to-br from-slate-50/80 via-white to-orange-50/40 p-6">
            <img
              src="/onboarding-logistics.jpg"
              alt="RideBasket delivery scooter and mini-truck"
              className="w-full max-w-[460px] object-contain mix-blend-multiply select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
