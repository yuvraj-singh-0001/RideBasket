import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  MapPin,
  Package,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

const STEPS = [
  {
    id: 1,
    num: '01',
    icon: MapPin,
    title: 'Enter Pickup & Drop',
    desc: 'Use live GPS auto-detect or search any street, colony, metro station, or industrial hub across the city.',
    meta: 'Live GPS Auto-Detect',
  },
  {
    id: 2,
    num: '02',
    icon: Package,
    title: 'Choose Package & Vehicle',
    desc: 'Select parcel category, weight class, and receiver details — compare real road fares across Bikes, EVs & Trucks.',
    meta: '6 Vehicles · Upfront Fares',
  },
  {
    id: 3,
    num: '03',
    icon: ShieldCheck,
    title: 'Track Live with OTP',
    desc: 'Watch your assigned partner approach in real time, share live tracking on WhatsApp, and download your invoice.',
    meta: '4-Digit OTP Verified',
  },
];

function AnimatedConnector({ active, arrowPulse }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex w-full items-center px-1 pt-9"
    >
      <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-slate-200/90">
        {/* Soft dashed base track */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, transparent, transparent 6px, #cbd5e1 6px, #cbd5e1 12px)',
          }}
        />
        {/* Real-time solid orange progress fill */}
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#FF5613] to-[#ff7d47] transition-all duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: active ? '100%' : '0%' }}
        />
        {/* Subtle live traveling signal dot when active */}
        {arrowPulse && (
          <span
            className="absolute top-1/2 h-2 w-8 -translate-y-1/2 rounded-full bg-white/80 blur-[1px]"
            style={{
              animation: 'rb-signal-travel 1.6s linear infinite',
            }}
          />
        )}
      </div>

      {/* Crisp animated arrowhead node */}
      <span
        className={`-ml-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
          active
            ? 'scale-100 border-[#FF5613] bg-[#FF5613] text-white shadow-[0_6px_16px_rgba(255,86,19,0.35)]'
            : 'scale-90 border-slate-200 bg-white text-slate-300'
        }`}
      >
        <ArrowRight className="h-3.5 w-3.5 stroke-[2.6]" />
      </span>
    </div>
  );
}

export default function DesktopHowItWorks() {
  const sectionRef = useRef(null);
  const timersRef = useRef([]);
  // phase: 0 (idle) -> 1 (step 1) -> 2 (arrow 1) -> 3 (step 2) -> 4 (arrow 2) -> 5 (step 3 complete)
  const [phase, setPhase] = useState(0);
  const [hoveredStep, setHoveredStep] = useState(null);
  const hasPlayedRef = useRef(false);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const playSequence = () => {
    clearTimers();
    setPhase(0);
    const schedule = [
      { p: 1, t: 100 },
      { p: 2, t: 620 },
      { p: 3, t: 1320 },
      { p: 4, t: 1860 },
      { p: 5, t: 2560 },
    ];
    timersRef.current = schedule.map(({ p, t }) =>
      setTimeout(() => setPhase(p), t)
    );
  };

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayedRef.current) {
            hasPlayedRef.current = true;
            playSequence();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, []);

  // Subtle repeating live highlight cycle once sequence finishes
  const [pulseStep, setPulseStep] = useState(null);
  useEffect(() => {
    if (phase < 5) {
      setPulseStep(null);
      return undefined;
    }
    let idx = 0;
    const id = setInterval(() => {
      idx = (idx % 3) + 1;
      setPulseStep(idx);
    }, 2200);
    return () => clearInterval(id);
  }, [phase]);

  const stepActive = (num) => {
    if (num === 1) return phase >= 1;
    if (num === 2) return phase >= 3;
    return phase >= 5;
  };

  const isHighlighted = (num) => hoveredStep === num || (!hoveredStep && pulseStep === num);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="how-it-works-heading"
      className="border-t border-slate-200/80 pt-16"
    >
      {/* Inline keyframes scoped cleanly for the traveling signal dot */}
      <style>{`
        @keyframes rb-signal-travel {
          0% { left: -24%; opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { left: 105%; opacity: 0; }
        }
      `}</style>

      {/* Modern Header */}
      <div className="mb-14 flex flex-col items-center gap-3 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5613]">
          <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
          Simple Process
          <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
        </div>
        <h2
          id="how-it-works-heading"
          className="text-3xl font-extrabold tracking-tight text-slate-950 xl:text-4xl"
        >
          How RideBasket works in{' '}
          <span className="text-[#FF5613]">3 simple steps</span>
        </h2>
        <p className="max-w-xl text-[15px] font-medium leading-relaxed text-slate-500">
          From pickup pin to OTP-verified doorstep delivery — every step connects smoothly in
          real time.
        </p>

        <button
          type="button"
          onClick={playSequence}
          className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[11px] font-bold text-slate-500 transition-colors hover:border-orange-300 hover:text-[#FF5613]"
        >
          <RotateCcw className="h-3 w-3" />
          Replay flow
        </button>
      </div>

      {/* Connected Real-Time Step Flow (Open Layout · No Heavy Boxes) */}
      <div className="grid grid-cols-[1fr_minmax(72px,110px)_1fr_minmax(72px,110px)_1fr] items-start gap-2">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const active = stepActive(step.id);
          const highlighted = isHighlighted(step.id);

          return (
            <React.Fragment key={step.id}>
              <article
                onMouseEnter={() => setHoveredStep(step.id)}
                onMouseLeave={() => setHoveredStep(null)}
                className={`group flex flex-col items-center px-3 text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-30'
                }`}
              >
                {/* Floating Step Icon Node with Real-Time Ring */}
                <div className="relative mb-6 flex h-[76px] w-[76px] items-center justify-center">
                  {/* Ambient pulse ring on active/highlight */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-[1.5rem] transition-all duration-500 ${
                      highlighted
                        ? 'scale-115 bg-[#FF5613]/15 opacity-100'
                        : active
                        ? 'scale-105 bg-[#FF5613]/8 opacity-100'
                        : 'scale-95 bg-transparent opacity-0'
                    }`}
                  />
                  <div
                    className={`relative z-10 flex h-full w-full items-center justify-center rounded-[1.5rem] border transition-all duration-500 ${
                      highlighted
                        ? '-translate-y-1 border-[#FF5613] bg-[#FF5613] text-white shadow-[0_18px_38px_rgba(255,86,19,0.32)]'
                        : active
                        ? 'border-orange-200 bg-white text-[#FF5613] shadow-[0_14px_32px_rgba(15,23,42,0.08)]'
                        : 'border-slate-200 bg-slate-50 text-slate-400'
                    }`}
                  >
                    <Icon className="h-8 w-8 stroke-[2]" />
                  </div>

                  {/* Corner Step Number Badge */}
                  <span
                    className={`absolute -top-2 -right-2 z-20 flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-extrabold tracking-tight ring-2 ring-slate-50 transition-all duration-500 ${
                      highlighted
                        ? 'bg-[#110e0c] text-white'
                        : active
                        ? 'bg-[#FF5613] text-white shadow-sm'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {step.num}
                  </span>
                </div>

                {/* Copy */}
                <h3
                  className={`text-xl font-extrabold tracking-tight transition-colors duration-300 ${
                    highlighted ? 'text-[#FF5613]' : 'text-slate-950'
                  }`}
                >
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[290px] text-[14.5px] leading-relaxed text-slate-500">
                  {step.desc}
                </p>

                {/* Live Micro-Status Pill */}
                <div
                  className={`mt-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11.5px] font-bold transition-all duration-500 ${
                    active
                      ? 'border-orange-200/80 bg-orange-50/70 text-[#c23306]'
                      : 'border-slate-200 bg-white text-slate-400'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      active ? 'bg-[#FF5613]' : 'bg-slate-300'
                    } ${highlighted ? 'animate-pulse' : ''}`}
                  />
                  {step.meta}
                </div>
              </article>

              {/* Real-Time Animated Connecting Arrow between steps */}
              {idx < STEPS.length - 1 && (
                <AnimatedConnector
                  active={idx === 0 ? phase >= 2 : phase >= 4}
                  arrowPulse={phase >= 5}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}
