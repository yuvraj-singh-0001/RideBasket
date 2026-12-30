import React from 'react';
import { ArrowRight, Clock, ShieldCheck, Weight } from 'lucide-react';
import { PARCEL_TYPES, VEHICLES } from '../data/logistics';
import { useApp } from '../context/AppContext';

export default function ServicesView() {
  const { openBooking } = useApp();

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pt-4 pb-8 lg:px-6 lg:pt-8">
      <div className="hidden lg:block">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          All Delivery Vehicles &amp; Services
        </h1>
        <p className="text-sm text-slate-500">
          Choose the right vehicle for couriers, parcels, shop stock, or shifting
        </p>
      </div>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {VEHICLES.map((veh) => (
          <div
            key={veh.id}
            className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-xs transition-all hover:border-orange-300 hover:shadow-md sm:p-5"
          >
            <div className="flex items-center gap-4">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#f6f7f9] p-2">
                {veh.badge && (
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FF5613] px-2 py-0.5 text-[9px] font-extrabold text-white">
                    {veh.badge}
                  </span>
                )}
                <img
                  src={veh.image}
                  alt={veh.name}
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-extrabold text-slate-900">{veh.name}</h2>
                <p className="text-xs font-medium text-slate-500">{veh.tagline}</p>
                <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-bold text-slate-600">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1">
                    <Weight className="h-3 w-3 text-[#FF5613]" />
                    {veh.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1">
                    <Clock className="h-3 w-3 text-[#FF5613]" />
                    {veh.etaMin} min ETA
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <div>
                <div className="text-[11px] font-medium text-slate-400">
                  Base ₹{veh.baseFare} + ₹{veh.perKm}/km · {veh.size}
                </div>
                <div className="text-base font-extrabold text-slate-900">
                  Starts at ₹{veh.baseFare}
                </div>
              </div>
              <button
                type="button"
                onClick={() => openBooking({ vehicleId: veh.id, mode: veh.category })}
                className="tap-scale inline-flex items-center gap-1.5 rounded-xl bg-[#FF5613] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#ea4508]"
              >
                Book <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* What you can send */}
      <div className="space-y-3 rounded-3xl border border-slate-200/80 bg-white p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-slate-900">What can you send?</h3>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Insured
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {PARCEL_TYPES.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() =>
                openBooking({
                  vehicleId: type.id === 'shift' || type.id === 'stock' ? 'truck' : 'bike',
                  mode: type.id === 'shift' || type.id === 'stock' ? 'truck' : 'parcel',
                })
              }
              className="tap-scale flex flex-col items-center rounded-2xl border border-slate-100 bg-slate-50/70 p-3 text-center transition-colors hover:border-orange-200 hover:bg-orange-50/40"
            >
              <span className="text-2xl">{type.emoji}</span>
              <span className="mt-1.5 text-xs font-extrabold text-slate-900">{type.label}</span>
              <span className="text-[10px] text-slate-500">{type.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
