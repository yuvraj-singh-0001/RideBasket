import React, { useState } from 'react';
import {
  ArrowRight,
  Package,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  CITY_LOCATIONS,
  DRIVERS,
  PARCEL_SIZES,
  PARCEL_TYPES,
  calcDistanceKm,
} from '../data/places';
import { useApp } from '../context/AppContext';
import RouteMap from '../components/RouteMap';

export default function ParcelView() {
  const { createParcelOrder, navigateTo, showToast } = useApp();

  const [pickupId, setPickupId] = useState(CITY_LOCATIONS[0].id);
  const [dropId, setDropId] = useState(CITY_LOCATIONS[4].id);
  const [parcelTypeId, setParcelTypeId] = useState('docs');
  const [sizeId, setSizeId] = useState('small');
  const [fragile, setFragile] = useState(false);
  const [receiverName, setReceiverName] = useState('');
  const [receiverPhone, setReceiverPhone] = useState('');
  const [note, setNote] = useState('');

  const pickup = CITY_LOCATIONS.find((l) => l.id === pickupId) || CITY_LOCATIONS[0];
  const drop = CITY_LOCATIONS.find((l) => l.id === dropId) || CITY_LOCATIONS[4];
  const parcelType = PARCEL_TYPES.find((t) => t.id === parcelTypeId) || PARCEL_TYPES[0];
  const parcelSize = PARCEL_SIZES.find((s) => s.id === sizeId) || PARCEL_SIZES[0];

  const distanceKm = calcDistanceKm(pickup, drop);
  const baseCost = Math.round(39 + distanceKm * 10);
  const fragileFee = fragile ? 20 : 0;
  const totalFare = baseCost + parcelSize.fee + fragileFee;

  const handleDispatch = (e) => {
    e.preventDefault();
    if (pickupId === dropId) {
      showToast('Select different pickup and drop points.', 'error');
      return;
    }
    const driver = DRIVERS[Math.floor(Math.random() * DRIVERS.length)];
    createParcelOrder({
      title: `Parcel · ${parcelType.label}`,
      subtitle: `${pickup.name} → ${drop.name}`,
      parcelType: parcelType.label,
      parcelSize: parcelSize.label,
      receiverName: receiverName.trim() || 'Recipient',
      receiverPhone: receiverPhone.trim() || '+91 98765 00112',
      note: note.trim(),
      fragile,
      distanceKm,
      total: totalFare,
      payment: 'UPI',
      driver,
      otp: String(Math.floor(1000 + Math.random() * 9000)),
    });
    navigateTo('orders');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-3 pb-8 lg:px-6 lg:pt-8">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
        {/* Form column */}
        <form
          onSubmit={handleDispatch}
          className="space-y-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-7 lg:p-7"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
                <Sparkles className="h-3 w-3" />
                Door-to-door in 25 min
              </span>
              <h1 className="mt-1.5 text-xl font-extrabold text-slate-900 lg:text-2xl">
                Send a city parcel
              </h1>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-sm">
              <Package className="h-5 w-5" />
            </span>
          </div>

          {/* Pickup & Drop */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-600">
                Pickup from
              </label>
              <select
                value={pickupId}
                onChange={(e) => setPickupId(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
              >
                {CITY_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-600">
                Deliver to
              </label>
              <select
                value={dropId}
                onChange={(e) => setDropId(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
              >
                {CITY_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Package Type */}
          <div>
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-400">
              What are you sending?
            </label>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {PARCEL_TYPES.map((type) => {
                const isSelected = parcelTypeId === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setParcelTypeId(type.id)}
                    className={`tap-scale flex flex-col items-start rounded-2xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[#FF5613] bg-orange-50 ring-2 ring-orange-500/15'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span className="text-2xl">{type.emoji}</span>
                    <span className="mt-2 text-xs font-extrabold text-slate-900">
                      {type.label}
                    </span>
                    <span className="text-[10px] text-slate-500">{type.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size & Weight */}
          <div>
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Package size
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {PARCEL_SIZES.map((sz) => {
                const isSelected = sizeId === sz.id;
                return (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => setSizeId(sz.id)}
                    className={`tap-scale rounded-2xl border px-3.5 py-3 text-left transition-all ${
                      isSelected
                        ? 'border-[#FF5613] bg-orange-50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-slate-900">{sz.label}</span>
                      <span className="text-xs font-bold text-orange-700">
                        {sz.fee === 0 ? 'Included' : `+₹${sz.fee}`}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500">{sz.dim}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Receiver Details */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-600">
                Receiver name
              </label>
              <input
                type="text"
                value={receiverName}
                onChange={(e) => setReceiverName(e.target.value)}
                placeholder="e.g., Ananya Verma"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-600">
                Receiver phone
              </label>
              <input
                type="tel"
                value={receiverPhone}
                onChange={(e) => setReceiverPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-700">
              <input
                type="checkbox"
                checked={fragile}
                onChange={(e) => setFragile(e.target.checked)}
                className="h-4 w-4 rounded accent-orange-600"
              />
              Handle as fragile (+₹20 protective bag)
            </label>

            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Optional note (e.g., leave at reception)"
              className="flex-1 min-w-[200px] rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="tap-scale flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF5613] py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-600/25 transition-colors hover:bg-[#ea4508] lg:hidden"
          >
            Schedule Pickup · ₹{totalFare}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Live Route + Fare Summary */}
        <div className="space-y-4 lg:col-span-5">
          <RouteMap
            pickup={pickup}
            drop={drop}
            vehicleEmoji="📦"
            className="h-56 w-full shadow-sm lg:h-64"
          />

          <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm lg:p-6">
            <h2 className="text-base font-extrabold text-slate-900">Parcel Summary</h2>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Distance charge ({distanceKm} km)</span>
                <span className="font-bold text-slate-900">₹{baseCost}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Size ({parcelSize.label})</span>
                <span className="font-bold text-slate-900">
                  {parcelSize.fee === 0 ? 'FREE' : `₹${parcelSize.fee}`}
                </span>
              </div>
              {fragile && (
                <div className="flex justify-between text-slate-600">
                  <span>Fragile care sleeve</span>
                  <span className="font-bold text-slate-900">₹{fragileFee}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-slate-900">
                <span>Total payable</span>
                <span className="text-orange-700">₹{totalFare}</span>
              </div>
            </div>

            <div className="space-y-2 rounded-2xl bg-slate-50 p-3.5 text-xs text-slate-600">
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <ShieldCheck className="h-4 w-4 text-[#FF5613]" />
                Protected up to ₹2,500 against transit damage
              </div>
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#FF5613]" />
                OTP handover required at destination
              </div>
            </div>

            <button
              type="button"
              onClick={handleDispatch}
              className="tap-scale hidden w-full items-center justify-center gap-2 rounded-2xl bg-[#FF5613] py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-600/25 transition-colors hover:bg-[#ea4508] lg:flex"
            >
              Schedule Pickup · ₹{totalFare}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
