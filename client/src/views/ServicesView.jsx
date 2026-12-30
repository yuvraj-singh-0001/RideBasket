import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Clock,
  Ruler,
  ShieldCheck,
  Weight,
} from 'lucide-react';
import { PARCEL_TYPES, VEHICLES } from '../data/logistics';
import { useApp } from '../context/AppContext';
import { ParcelAssortmentArt } from '../components/ParcelAssortmentArt';

const CATEGORY_META = {
  docs: {
    bestFor: 'Best: Bike / EV',
    examples: 'Legal files, envelopes, keys, IDs & bank papers',
    vehicleId: 'bike',
    mode: 'parcel',
  },
  food: {
    bestFor: 'Best: Bike / EV',
    examples: 'Home tiffins, bakery cakes, meals & gift hampers',
    vehicleId: 'ev',
    mode: 'parcel',
  },
  clothes: {
    bestFor: 'Best: EV / Bike',
    examples: 'Boutique orders, laundry bags, retail & luggage',
    vehicleId: 'ev',
    mode: 'parcel',
  },
  tech: {
    bestFor: 'Best: Bike / EV',
    examples: 'Laptops, chargers, spare parts & fragile gadgets',
    vehicleId: 'bike',
    mode: 'parcel',
  },
  stock: {
    bestFor: 'Best: 3-Wheeler',
    examples: 'Wholesale cartons, shop inventory & D2C pallets',
    vehicleId: 'auto',
    mode: 'truck',
  },
  shift: {
    bestFor: 'Best: Mini-Truck',
    examples: 'Sofas, appliances, office desks & full house shifting',
    vehicleId: 'truck',
    mode: 'truck',
  },
};

export default function ServicesView() {
  const { openBooking } = useApp();
  const [filter, setFilter] = useState('all'); // 'all' | 'parcel' | 'truck'

  const filteredVehicles =
    filter === 'all'
      ? VEHICLES
      : VEHICLES.filter((v) => v.category === filter);

  return (
    <>
      {/* ================= MOBILE VIEW (< lg) — 100% LOCKED ================= */}
      <div className="mx-auto max-w-6xl space-y-6 px-4 pt-4 pb-8 lg:hidden">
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
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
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

      {/* ================= DESKTOP FLAGSHIP SERVICES & RATE CARD (>= lg) ================= */}
      <div className="mx-auto hidden max-w-7xl space-y-20 px-6 pt-12 pb-16 lg:block">
        {/* Centered Fleet Header + Filter Tabs */}
        <section className="space-y-10">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5613]">
              <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
              Our Fleet &amp; Rate Card
              <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 xl:text-[2.85rem]">
              All Delivery Vehicles &amp; Services
            </h1>
            <p className="max-w-2xl text-[15.5px] font-medium leading-relaxed text-slate-500">
              Choose the right vehicle for couriers, parcels, shop stock, or home shifting —
              transparent upfront per-kilometer fares with OTP-verified handover.
            </p>

            {/* Filter Switcher */}
            <div className="mt-2 inline-flex items-center gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              {[
                { id: 'all', label: `All Vehicles (${VEHICLES.length})` },
                { id: 'parcel', label: 'Parcel & Couriers (2)' },
                { id: 'truck', label: 'Cargo & Trucks (4)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`tap-scale rounded-xl px-5 py-2 text-xs font-extrabold transition-all ${
                    filter === tab.id
                      ? 'bg-[#110e0c] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Spacious 3-Column 70% Image / 30% Minimal Text Vehicle Cards */}
          <div
            key={filter}
            className={`grid gap-7 animate-slide-text-in ${
              filteredVehicles.length === 2 ? 'mx-auto max-w-4xl grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {filteredVehicles.map((veh) => (
              <article
                key={veh.id}
                onClick={() => openBooking({ vehicleId: veh.id, mode: veh.category })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) =>
                  e.key === 'Enter' && openBooking({ vehicleId: veh.id, mode: veh.category })
                }
                className="group relative flex h-[380px] cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_10px_32px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-300 hover:shadow-[0_24px_56px_rgba(255,86,19,0.12)]"
              >
                {/* Badge */}
                {veh.badge && (
                  <span className="absolute top-4 right-4 z-10 rounded-full bg-[#FF5613] px-3 py-1 text-[10px] font-extrabold tracking-wide text-white shadow-[0_4px_14px_rgba(255,86,19,0.32)]">
                    {veh.badge}
                  </span>
                )}

                {/* 70% Dominant Large Vehicle Studio Image */}
                <div className="relative flex h-[70%] w-full items-center justify-center bg-gradient-to-b from-[#f7f8fa] to-[#eff1f5] p-3 transition-colors group-hover:from-[#fff6f0] group-hover:to-[#ffece0]">
                  <img
                    src={veh.image}
                    alt={`${veh.name} — ${veh.capacity} delivery vehicle`}
                    className="h-full w-full scale-[1.06] object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.14]"
                  />
                </div>

                {/* 30% Clean Minimal Info & Book Footer */}
                <div className="flex h-[30%] items-center justify-between gap-4 border-t border-slate-100 bg-white px-6">
                  <div className="min-w-0">
                    <h2 className="truncate text-xl font-extrabold tracking-tight text-slate-950">
                      {veh.name}
                    </h2>
                    <div className="mt-1 flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <span>{veh.capacity.replace('Up to ', '')}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" />
                      <span>{veh.etaMin} min</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" />
                      <span className="font-extrabold text-slate-950">₹{veh.baseFare}</span>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl bg-[#110e0c] px-4 py-2.5 text-xs font-extrabold text-white transition-colors group-hover:bg-[#FF5613]">
                    <span>Book</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Professional "What can you send?" Section with Bespoke Isometric Artwork */}
        <section
          aria-labelledby="what-send-heading"
          className="space-y-10 border-t border-slate-200/80 pt-16"
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5613]">
              <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
              Parcel Categories
              <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
            </div>
            <h2
              id="what-send-heading"
              className="text-3xl font-extrabold tracking-tight text-slate-950 xl:text-4xl"
            >
              What can you send with RideBasket?
            </h2>
            <p className="max-w-2xl text-[15px] font-medium leading-relaxed text-slate-500">
              Every delivery is protected with 4-digit OTP handover, live route tracking, and
              careful partner handling — from envelopes to full home furniture.
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-200/80">
              <ShieldCheck className="h-3.5 w-3.5" />
              100% OTP Verified &amp; Transit Protected
            </span>
          </div>

          <div className="grid grid-cols-3 gap-7">
            {PARCEL_TYPES.map((type) => {
              const meta = CATEGORY_META[type.id] || {};
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() =>
                    openBooking({
                      vehicleId: meta.vehicleId || 'bike',
                      mode: meta.mode || 'parcel',
                    })
                  }
                  className="group flex h-[320px] flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white text-left shadow-[0_8px_26px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-300 hover:shadow-[0_22px_50px_rgba(255,86,19,0.1)]"
                >
                  {/* 72% Dominant Bespoke Isometric Artwork */}
                  <div className="flex h-[72%] w-full items-center justify-center bg-gradient-to-b from-[#fff7f2] to-[#ffede3]/70 px-4 pt-3">
                    <ParcelAssortmentArt
                      category={type.id}
                      className="h-full w-full scale-[1.06] transition-transform duration-300 group-hover:scale-[1.12]"
                    />
                  </div>

                  {/* 28% Minimal Clean Footer */}
                  <div className="flex h-[28%] w-full items-center justify-between gap-3 border-t border-slate-100 bg-white px-6">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-extrabold tracking-tight text-slate-950">
                        {type.label}
                      </h3>
                      <span className="text-xs font-bold text-[#FF5613]">
                        {meta.bestFor?.replace('Best: ', '')}
                      </span>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-800 transition-colors group-hover:bg-[#FF5613] group-hover:text-white">
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Subtle Compliance Notice */}
          <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-6 py-3.5 text-xs font-semibold text-slate-600">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#FF5613]" />
            <span>
              <strong className="text-slate-900">Not allowed for transit:</strong>{' '}
              Flammables, explosives, hazardous chemicals, illegal goods, alcohol, or open cash.
            </span>
          </div>
        </section>

        {/* Clean Hairline Transparent Rate Card Table */}
        <section
          aria-labelledby="rate-card-heading"
          className="space-y-8 border-t border-slate-200/80 pt-16"
        >
          <div className="flex items-end justify-between gap-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5613]">
                Quick Comparison
              </span>
              <h2
                id="rate-card-heading"
                className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-950"
              >
                Transparent Vehicle Rate Card
              </h2>
            </div>
            <p className="text-sm font-medium text-slate-500">
              Final fare is shown upfront before every booking · Zero hidden charges
            </p>
          </div>

          <div className="overflow-hidden border-t border-b border-slate-200/90">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200/90 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  <th className="py-4 pr-4">Vehicle</th>
                  <th className="px-4 py-4">Max Weight</th>
                  <th className="px-4 py-4">Dimensions</th>
                  <th className="px-4 py-4">Avg. Pickup</th>
                  <th className="px-4 py-4">Base Fare</th>
                  <th className="px-4 py-4">Per km</th>
                  <th className="py-4 pl-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/75 text-sm">
                {VEHICLES.map((veh) => (
                  <tr
                    key={veh.id}
                    className="transition-colors hover:bg-orange-50/40"
                  >
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={veh.image}
                          alt={veh.name}
                          className="h-10 w-12 object-contain mix-blend-multiply"
                        />
                        <div>
                          <div className="font-extrabold text-slate-950">{veh.name}</div>
                          <div className="text-xs font-medium text-slate-500">
                            {veh.category === 'truck' ? 'Cargo & Truck' : 'Parcel Courier'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 font-bold text-slate-700">{veh.capacity}</td>
                    <td className="px-4 py-4 font-medium text-slate-600">{veh.size}</td>
                    <td className="px-4 py-4 font-semibold text-slate-700">{veh.etaMin} min</td>
                    <td className="px-4 py-4 font-extrabold text-slate-950">₹{veh.baseFare}</td>
                    <td className="px-4 py-4 font-bold text-[#FF5613]">₹{veh.perKm}/km</td>
                    <td className="py-4 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => openBooking({ vehicleId: veh.id, mode: veh.category })}
                        className="tap-scale inline-flex items-center gap-1 rounded-xl bg-[#110e0c] px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#FF5613]"
                      >
                        Book
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
