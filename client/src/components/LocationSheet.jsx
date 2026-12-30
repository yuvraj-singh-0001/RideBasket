import React, { useState } from 'react';
import {
  Briefcase,
  Check,
  Clock,
  Home,
  Loader2,
  LocateFixed,
  MapPin,
  Plus,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LocationSheet() {
  const {
    isLocationOpen,
    setIsLocationOpen,
    addresses,
    activeAddress,
    selectAddress,
    addAddress,
    detectLiveLocation,
    isLocating,
    showToast,
  } = useApp();

  const [showAddForm, setShowAddForm] = useState(false);
  const [label, setLabel] = useState('Home');
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');

  if (!isLocationOpen) return null;

  const handleUseLive = async () => {
    const res = await detectLiveLocation({ silent: false });
    if (res) setIsLocationOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Please enter area or building name', 'error');
      return;
    }
    addAddress({
      label: label.trim() || 'Saved',
      title: title.trim(),
      detail: detail.trim() || title.trim(),
    });
    setTitle('');
    setDetail('');
    setShowAddForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div
        onClick={() => setIsLocationOpen(false)}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
      />

      <div className="animate-sheet-up relative w-full max-w-md overflow-hidden rounded-t-[2rem] bg-white shadow-2xl sm:animate-pop-in sm:rounded-3xl">
        <div className="flex justify-center pt-2.5 sm:hidden">
          <div className="h-1.5 w-12 rounded-full bg-slate-300" />
        </div>

        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-extrabold text-slate-900">Select pickup location</h2>
          <button
            type="button"
            onClick={() => setIsLocationOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {/* Real Live GPS Fetch Button */}
          <button
            type="button"
            disabled={isLocating}
            onClick={handleUseLive}
            className="tap-scale flex w-full items-center gap-3 rounded-2xl border border-orange-200 bg-orange-50/70 p-3.5 text-left transition-colors hover:bg-orange-100/70"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF5613] text-white shadow-sm">
              {isLocating ? (
                <Loader2 className="h-4.5 w-4.5 animate-spin" />
              ) : (
                <LocateFixed className="h-4.5 w-4.5" />
              )}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-slate-900">
                {isLocating ? 'Fetching live GPS location...' : 'Use Live Current Location'}
              </div>
              <div className="truncate text-xs font-medium text-orange-700">
                Auto-detect your exact street &amp; city via GPS
              </div>
            </div>
          </button>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Saved &amp; recent places
              </span>
              <button
                type="button"
                onClick={() => setShowAddForm((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#FF5613]"
              >
                <Plus className="h-3.5 w-3.5" />
                {showAddForm ? 'Cancel' : 'Add'}
              </button>
            </div>

            {showAddForm && (
              <form onSubmit={handleSubmit} className="space-y-2.5 rounded-2xl bg-slate-50 p-3.5">
                <div className="flex gap-2">
                  {['Home', 'Office', 'Warehouse'].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setLabel(tag)}
                      className={`rounded-lg px-3 py-1 text-xs font-bold ${
                        label === tag
                          ? 'bg-[#FF5613] text-white'
                          : 'border border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Locality / Area / Building"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium focus:border-[#FF5613] focus:outline-none"
                />
                <input
                  type="text"
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder="Full street address, city"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium focus:border-[#FF5613] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#FF5613] py-2 text-xs font-extrabold text-white"
                >
                  Save Address
                </button>
              </form>
            )}

            <div className="max-h-60 space-y-2 overflow-y-auto">
              {addresses.map((addr) => {
                const isSelected = activeAddress.id === addr.id;
                const Icon =
                  addr.icon === 'home' ? Home : addr.icon === 'clock' ? Clock : addr.icon === 'work' ? Briefcase : MapPin;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => selectAddress(addr)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[#FF5613] bg-orange-50/60'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-extrabold text-slate-900">
                          {addr.title}
                        </div>
                        <div className="truncate text-[11px] text-slate-500">{addr.detail}</div>
                      </div>
                    </div>
                    {isSelected && <Check className="h-4 w-4 shrink-0 text-[#FF5613]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
