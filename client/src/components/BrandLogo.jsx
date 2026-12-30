import React from 'react';

export default function BrandLogo({
  size = 'md',
  showWordmark = true,
  wordmarkLight = false,
  subtitle = '',
  className = '',
}) {
  const sizes = {
    xs: { box: 'h-8 w-8 rounded-lg p-1', text: 'text-sm' },
    sm: { box: 'h-9 w-9 rounded-xl p-1', text: 'text-base' },
    md: { box: 'h-11 w-11 rounded-2xl p-1', text: 'text-xl' },
    lg: { box: 'h-14 w-14 rounded-2xl p-1.5', text: 'text-2xl' },
  };

  const s = sizes[size] || sizes.md;

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-black ring-1 ring-white/10 shadow-md shadow-black/25 ${s.box}`}
      >
        <img
          src="/mainlogo.png"
          alt="RideBasket logo"
          className="h-full w-full scale-[1.28] object-contain select-none"
          draggable={false}
        />
      </div>

      {showWordmark && (
        <div className="leading-tight">
          <div
            className={`font-extrabold tracking-tight ${s.text} ${
              wordmarkLight ? 'text-white' : 'text-slate-950'
            }`}
          >
            Ride<span>Basket</span>
            <span className="text-[#FF5613]">.</span>
          </div>
          {subtitle && (
            <p
              className={`-mt-0.5 text-[10px] font-semibold uppercase tracking-widest ${
                wordmarkLight ? 'text-slate-400' : 'text-slate-400'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
