import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Zap,
} from 'lucide-react';
import { PARCEL_TYPES } from '../data/logistics';
import { useApp } from '../context/AppContext';
import ReceiverDetailsSheet from '../components/ReceiverDetailsSheet';
import { LoadSizeIcon, ParcelAssortmentArt } from '../components/ParcelAssortmentArt';

const LOAD_SIZES = [
  {
    id: 'small',
    title: 'Small Parcel',
    weight: '0 – 5 kg',
    desc: 'Documents, keys, small gadgets',
    vehicleLabel: 'Bike',
    vehicleId: 'bike',
    mode: 'parcel',
    emoji: '✉️',
    popular: false,
  },
  {
    id: 'medium',
    title: 'Medium Box',
    weight: '5 – 20 kg',
    desc: 'Laptop, kitchen appliance, clothes',
    vehicleLabel: 'Bike / EV',
    vehicleId: 'ev',
    mode: 'parcel',
    emoji: '📦',
    popular: true,
  },
  {
    id: 'large',
    title: 'Large Load',
    weight: '20 – 500 kg',
    desc: 'TV, washing machine, multiple cartons',
    vehicleLabel: '3-Wheeler',
    vehicleId: 'auto',
    mode: 'truck',
    emoji: '🧰',
    popular: false,
  },
  {
    id: 'bulk',
    title: 'Bulk Cargo',
    weight: '500 – 1000 kg',
    desc: 'Full house/office shifting, heavy goods',
    vehicleLabel: 'Mini-Truck',
    vehicleId: 'truck',
    mode: 'truck',
    emoji: '🛋️',
    popular: false,
  },
];

export default function PackageDetailsView() {
  const {
    activeAddress,
    dropDraft,
    navigateTo,
    openBooking,
    setServiceMode,
    setSelectedVehicleId,
    setBookingPackage,
  } = useApp();

  const [selectedCategoryId, setSelectedCategoryId] = useState('tech');
  const [showCategories, setShowCategories] = useState(false);
  const [selectedSizeId, setSelectedSizeId] = useState('medium');
  const [fragile, setFragile] = useState(true);
  const [showReceiverSheet, setShowReceiverSheet] = useState(false);

  const selectedCategory =
    PARCEL_TYPES.find((c) => c.id === selectedCategoryId) || PARCEL_TYPES[3];
  const selectedSize =
    LOAD_SIZES.find((s) => s.id === selectedSizeId) || LOAD_SIZES[1];

  const pickupShort = (activeAddress?.short || activeAddress?.title || 'Pickup')
    .split(',')[0]
    .trim();
  const dropShort = (dropDraft || 'Connaught Place').split(',')[0].trim();

  const handleContinueToVehicles = () => {
    setSelectedVehicleId(selectedSize.vehicleId);
    setServiceMode(selectedSize.mode);
    setBookingPackage({
      categoryId: selectedCategory.id,
      categoryLabel: selectedCategory.label,
      sizeId: selectedSize.id,
      weight: selectedSize.weight,
      fragile,
    });
    // Step 3: Go straight to live Map + Distance + Fare Vehicle Picker!
    openBooking({
      mode: selectedSize.mode,
      vehicleId: selectedSize.vehicleId,
      dropText: dropDraft || 'Connaught Place, New Delhi',
    });
  };

  return (
    <div className="min-h-dvh bg-[#fff4ee] lg:flex lg:items-start lg:justify-center lg:bg-[#f6f5f3] lg:px-6 lg:py-8">
      <div className="relative flex min-h-dvh w-full flex-col bg-[#fff4ee] shadow-[0_24px_64px_rgba(15,23,42,0.1)] lg:min-h-[720px] lg:max-w-[520px] lg:overflow-hidden lg:rounded-[2.25rem]">
        {/* ================= TOP ROUTE PILL & ILLUSTRATION ================= */}
        <div className="relative px-4 pt-[max(0.85rem,env(safe-area-inset-top))] pb-3 lg:pt-5">
          {/* Floating white route card with rich soft shadow */}
          <div className="relative z-20 flex items-center gap-2.5 rounded-2xl border border-orange-100/80 bg-white px-3 py-2.5 shadow-[0_12px_28px_rgba(20,18,17,0.08)]">
            <button
              type="button"
              onClick={() => navigateTo('plan')}
              aria-label="Back to Plan Delivery"
              className="tap-scale flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-800 hover:bg-slate-100"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[13.5px] font-extrabold text-slate-900">
                <span className="truncate max-w-[42%]">{pickupShort}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#FF5613]" />
                <span className="truncate max-w-[48%]">{dropShort}</span>
              </div>
              <span className="mt-0.5 inline-block rounded-md bg-orange-50 px-2 py-0.5 text-[10px] font-extrabold text-[#ea4508]">
                Step 2 of 3
              </span>
            </div>
          </div>

          {/* Dynamic Isometric Illustration matching selected category! */}
          <div key={selectedCategoryId} className="mt-1 flex items-center justify-center animate-pop-in">
            <ParcelAssortmentArt
              category={selectedCategoryId}
              className="h-44 w-full max-w-[360px] lg:h-48"
            />
          </div>
        </div>

        {/* ================= CURVED WHITE SHEET: WHAT ARE YOU SENDING? ================= */}
        <div className="relative z-10 flex flex-1 flex-col justify-between rounded-t-[2rem] bg-white px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-18px_50px_rgba(15,23,42,0.08)] sm:px-5">
          <div>
            {/* Subtle grab pill */}
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200" />

            <h1 className="text-center text-[1.25rem] font-extrabold tracking-tight text-slate-950">
              What are you sending?
            </h1>

            {/* Category Dropdown Card */}
            <div className="relative mt-3.5">
              <button
                type="button"
                onClick={() => setShowCategories((v) => !v)}
                className="tap-scale flex w-full items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white px-3.5 py-3 text-left shadow-[0_6px_18px_rgba(15,23,42,0.05)] hover:border-orange-200"
              >
                <span className="flex min-w-0 items-center gap-2.5 text-[13px] font-extrabold text-slate-900">
                  <span className="text-lg leading-none">{selectedCategory.emoji}</span>
                  <span className="truncate">Category: {selectedCategory.label}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-0.5 text-xs font-extrabold text-[#ea4508]">
                  Change
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      showCategories ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {showCategories && (
                <div className="animate-pop-in absolute top-full right-0 left-0 z-30 mt-2 grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
                  {PARCEL_TYPES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategoryId(cat.id);
                        setShowCategories(false);
                      }}
                      className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-bold transition-colors ${
                        selectedCategoryId === cat.id
                          ? 'bg-orange-50 text-[#FF5613]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-base">{cat.emoji}</span>
                      <span className="truncate">{cat.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 4 Load-Size Cards */}
            <div className="mt-3.5 space-y-2.5">
              {LOAD_SIZES.map((item) => {
                const isSelected = selectedSizeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedSizeId(item.id)}
                    className={`tap-scale flex w-full items-start gap-3 rounded-2xl border-[1.5px] p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[#141211] bg-[#fff7f2] shadow-[0_10px_26px_rgba(255,86,19,0.12)]'
                        : 'border-slate-100 bg-white shadow-[0_4px_14px_rgba(15,23,42,0.04)] hover:border-slate-200'
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        isSelected ? 'bg-orange-100/75' : 'bg-slate-50'
                      }`}
                    >
                      <LoadSizeIcon type={item.id} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[13.5px] font-extrabold text-slate-900">
                            {item.title}
                          </span>
                          <span className="ml-1.5 text-[11.5px] font-semibold text-slate-500">
                            📦 {item.weight}
                          </span>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                            isSelected
                              ? 'bg-[#FF5613] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {item.vehicleLabel}
                        </span>
                      </div>

                      <p className="mt-0.5 text-[11.5px] font-medium text-slate-500">
                        {item.desc}
                      </p>

                      {item.popular && (
                        <span className="mt-1.5 inline-flex items-center gap-0.5 rounded-full bg-[#FF5613] px-2 py-0.5 text-[9.5px] font-extrabold tracking-wide text-white shadow-xs">
                          <Zap className="h-2.5 w-2.5 fill-white" />
                          POPULAR
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fragile Toggle + Continue CTA */}
          <div className="mt-4 space-y-3 pt-2">
            <label className="flex cursor-pointer items-center gap-2.5 text-[13px] font-extrabold text-slate-800 select-none">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  fragile
                    ? 'border-[#FF5613] bg-[#FF5613] text-white shadow-xs shadow-orange-500/40'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {fragile && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </span>
              <input
                type="checkbox"
                checked={fragile}
                onChange={(e) => setFragile(e.target.checked)}
                className="sr-only"
              />
              <span>Fragile / Handle with care</span>
            </label>

            <button
              type="button"
              onClick={handleContinueToVehicles}
              className="tap-scale flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF5613] to-[#ff6b2b] py-4 text-[15px] font-extrabold text-white shadow-[0_14px_30px_rgba(255,86,19,0.36)] transition-all hover:brightness-105"
            >
              <span>Continue to Vehicles</span>
              <ArrowRight className="h-4.5 w-4.5 stroke-[2.6]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
