import React, { useEffect, useRef, useState } from 'react';
import { PROMO_BANNERS } from '../data/logistics';
import { useApp } from '../context/AppContext';

export default function PromoCarousel({ tall = false }) {
  const { openBooking } = useApp();
  const [activeIdx, setActiveIdx] = useState(0);
  const [wormStyle, setWormStyle] = useState({ left: 0, width: 22 });
  const prevIdxRef = useRef(0);
  const touchStartX = useRef(null);
  const wormTimerRef = useRef(null);

  const count = PROMO_BANNERS.length;
  const slotStep = 16;
  const activeW = 22;
  const getSlotLeft = (i) => i * slotStep;

  const goTo = (nextIdx) => {
    const normalized = ((nextIdx % count) + count) % count;
    if (normalized === activeIdx) return;
    const prevIdx = prevIdxRef.current;
    prevIdxRef.current = normalized;
    setActiveIdx(normalized);

    const fromLeft = getSlotLeft(prevIdx);
    const toLeft = getSlotLeft(normalized);
    const stretchLeft = Math.min(fromLeft, toLeft);
    const stretchRight = Math.max(fromLeft + activeW, toLeft + activeW);

    if (wormTimerRef.current) clearTimeout(wormTimerRef.current);
    setWormStyle({ left: stretchLeft, width: stretchRight - stretchLeft });
    wormTimerRef.current = setTimeout(() => {
      setWormStyle({ left: toLeft, width: activeW });
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (wormTimerRef.current) clearTimeout(wormTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      goTo(activeIdx + 1);
    }, 3800);
    return () => clearInterval(id);
  }, [activeIdx]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 36) return;
    goTo(delta < 0 ? activeIdx + 1 : activeIdx - 1);
  };

  return (
    <div className="space-y-2.5">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative overflow-hidden rounded-3xl bg-[#141211] shadow-[0_12px_28px_rgba(20,18,17,0.16)] ${
          tall ? 'h-[196px]' : 'h-[164px]'
        }`}
      >
        {/* Cross-fade + slight slide stacked layers so ALL 4 images stay GPU-decoded & NEVER appear blank! */}
        {PROMO_BANNERS.map((banner, idx) => {
          const isActive = idx === activeIdx;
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
              className={`absolute inset-0 grid cursor-pointer grid-cols-12 overflow-hidden bg-[#FF5613] transition-all duration-500 ease-out ${
                isActive
                  ? 'z-10 translate-x-0 opacity-100'
                  : 'pointer-events-none z-0 translate-x-4 opacity-0'
              }`}
            >
              {/* Left dark copy panel with crisp diagonal edge */}
              <div className="relative z-10 col-span-7 flex flex-col justify-between text-white">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 -right-5 bg-[#141211]"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 82% 100%, 0 100%)' }}
                />
                <div className={`relative z-10 flex h-full flex-col justify-between ${tall ? 'p-6' : 'p-4'}`}>
                  <div>
                    <span className="inline-block rounded-full bg-white/12 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-orange-300">
                      {banner.eyebrow}
                    </span>
                    <h3
                      className={`mt-1.5 whitespace-pre-line font-extrabold leading-[1.18] tracking-tight ${
                        tall ? 'text-xl' : 'text-[15px]'
                      }`}
                    >
                      {banner.title}
                    </h3>
                    <p className="mt-1 text-[10.5px] font-medium text-white/75 line-clamp-1">
                      {banner.subtitle}
                    </p>
                  </div>
                  <div>
                    <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 text-[11.5px] font-extrabold text-[#141211] shadow-sm">
                      {banner.cta}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right full-visibility 3D vehicle & parcel artwork panel */}
              <div className="relative col-span-5 flex items-center justify-center overflow-hidden bg-[#FF5613]">
                <img
                  src={banner.image}
                  alt={banner.eyebrow}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full scale-[1.08] object-cover object-center select-none"
                  draggable={false}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Elastic rubber-band worm dots */}
      <div className="flex justify-center">
        <div
          className="relative h-2"
          style={{ width: `${(count - 1) * slotStep + activeW}px` }}
        >
          {PROMO_BANNERS.map((b, i) => (
            <button
              key={b.id}
              type="button"
              aria-label={`Banner ${i + 1}`}
              onClick={() => goTo(i)}
              style={{ left: `${getSlotLeft(i) + 8}px` }}
              className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-slate-200 transition-colors hover:bg-slate-300"
            />
          ))}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#FF5613]"
            style={{
              left: `${wormStyle.left}px`,
              width: `${wormStyle.width}px`,
              transition:
                'left 240ms cubic-bezier(0.32, 1.25, 0.56, 1), width 240ms cubic-bezier(0.32, 1.25, 0.56, 1)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
