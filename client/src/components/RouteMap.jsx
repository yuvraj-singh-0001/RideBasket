import React from 'react';
import { CITY_LOCATIONS } from '../data/logistics';

export default function RouteMap({ pickup, drop, vehicleEmoji = '🛵', isLive = false, className = '' }) {
  const from = pickup || CITY_LOCATIONS[0];
  const to = drop || CITY_LOCATIONS[1];

  // Build a smooth curved quadratic path between pickup & drop
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const curveOffset = Math.abs(from.x - to.x) > 15 ? -10 : 12;
  const ctrlX = midX + curveOffset * 0.5;
  const ctrlY = midY + curveOffset;
  const pathD = `M ${from.x} ${from.y} Q ${ctrlX} ${ctrlY} ${to.x} ${to.y}`;

  // Midpoint along curve for the vehicle icon
  const vx = 0.25 * from.x + 0.5 * ctrlX + 0.25 * to.x;
  const vy = 0.25 * from.y + 0.5 * ctrlY + 0.25 * to.y;

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-slate-200 bg-[#f1f2f0] select-none ${className}`}
    >
      {/* Stylized city map grid */}
      <svg
        viewBox="0 0 100 92"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-label="Live city route map"
      >
        <defs>
          <pattern id="cityBlocks" width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill="#edf4ef" />
            <rect x="1.2" y="1.2" width="9.6" height="9.6" rx="1.6" fill="#e2ece5" />
          </pattern>
        </defs>

        <rect width="100" height="92" fill="url(#cityBlocks)" />

        {/* Green parks */}
        <rect x="8" y="8" width="14" height="11" rx="3" fill="#ccebd8" />
        <rect x="74" y="64" width="18" height="16" rx="4" fill="#ccebd8" />
        <circle cx="48" cy="64" r="7" fill="#d3eedd" />

        {/* Major roads */}
        <path d="M0 44 Q50 38 100 48" stroke="#ffffff" strokeWidth="3.2" fill="none" />
        <path d="M0 24 Q45 28 100 18" stroke="#ffffff" strokeWidth="2.4" fill="none" />
        <path d="M52 0 Q48 45 58 92" stroke="#ffffff" strokeWidth="3" fill="none" />
        <path d="M22 0 L28 92" stroke="#ffffff" strokeWidth="2" fill="none" />
        <path d="M78 0 L72 92" stroke="#ffffff" strokeWidth="2" fill="none" />

        {/* Route shadow */}
        <path
          d={pathD}
          stroke="#FF5613"
          strokeOpacity="0.2"
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Animated route line */}
        <path
          d={pathD}
          stroke="#FF5613"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="3.5 3.5"
          className="animate-dash-flow"
          fill="none"
        />

        {/* Landmarks */}
        {CITY_LOCATIONS.map((loc) => {
          const isStart = loc.id === from.id;
          const isEnd = loc.id === to.id;
          if (isStart || isEnd) return null;
          return (
            <g key={loc.id} opacity="0.55">
              <circle cx={loc.x} cy={loc.y} r="1.4" fill="#475569" />
            </g>
          );
        })}

        {/* Pickup marker */}
        <g transform={`translate(${from.x}, ${from.y})`}>
          <circle r="4.8" fill="#FF5613" fillOpacity="0.25" className="animate-vehicle-pulse" />
          <circle r="2.8" fill="#FF5613" stroke="#ffffff" strokeWidth="1.1" />
        </g>

        {/* Drop marker */}
        <g transform={`translate(${to.x}, ${to.y})`}>
          <circle r="3.4" fill="#0f172a" stroke="#ffffff" strokeWidth="1.1" />
          <circle r="1.1" fill="#ff7038" />
        </g>

        {/* Live vehicle dot */}
        <g transform={`translate(${vx}, ${vy})`}>
          <circle r="4.6" fill="#ffffff" stroke="#FF5613" strokeWidth="0.9" />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="4.6"
            style={{ pointerEvents: 'none' }}
          >
            {vehicleEmoji}
          </text>
        </g>
      </svg>

      {/* Top map pill */}
      <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md">
        <span className={`h-2 w-2 rounded-full ${isLive ? 'bg-orange-500 animate-pulse' : 'bg-orange-500'}`} />
        {isLive ? 'Live Captain Tracking' : 'Live City Traffic · Clear'}
      </div>

      {/* Bottom route legend */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-2xl bg-white/92 px-3 py-2 text-[11px] font-medium text-slate-700 shadow-sm backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF5613]" />
          <span className="truncate">{from.name}</span>
        </div>
        <span className="text-slate-300">→</span>
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-900" />
          <span className="truncate">{to.name}</span>
        </div>
      </div>
    </div>
  );
}
