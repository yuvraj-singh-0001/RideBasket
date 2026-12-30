import React, { useState } from 'react';
import { Check, LocateFixed, MapPin, Plus, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LocationSheet() {
  const {
    isLocationOpen,
    setIsLocationOpen,
    addresses,
    activeAddressId,
    setActiveAddressId,
    addAddress,
    showToast,
  } = useApp();

  const [showAddForm, setShowAddForm] = useState(false);
  const [label, setLabel] = useState('Home');
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');

  if (!isLocationOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Please enter flat / street name', 'error');
      return;
    }
    addAddress({
      label: label.trim() || 'Other',
      title: title.trim(),
      detail: detail.trim() || 'Bengaluru Central Zone',
    });
    setTitle('');
    setDetail('');
    setShowAddForm(false);
  };

  const handleUseCurrent = () => {
    setActiveAddressId(addresses[0].id);
    setIsLocationOpen(false);
    showToast('GPS location locked · 9 min delivery hub');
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
          <h2 className="text-base font-extrabold text-slate-900">Select delivery location</h2>
          <button
            type="button"
            onClick={() => setIsLocationOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={handleUseCurrent}
            className="tap-scale flex w-full items-center gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-3.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5613] text-white">
              <LocateFixed className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-orange-900">Use current location</div>
              <div className="text-xs text-orange-700">Auto-detect fastest 10-min hub</div>
            </div>
          </button>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Saved addresses
              </span>
              <button
                type="button"
                onClick={() => setShowAddForm((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-bold text-orange-700"
              >
                <Plus className="h-3.5 w-3.5" />
                {showAddForm ? 'Cancel' : 'New'}
              </button>
            </div>

            {showAddForm && (
              <form onSubmit={handleSubmit} className="space-y-2.5 rounded-2xl bg-slate-50 p-3.5">
                <div className="flex gap-2">
                  {['Home', 'Work', 'Other'].map((tag) => (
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
                  placeholder="House / Flat / Building"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium focus:border-orange-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder="Area, landmark, city"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium focus:border-orange-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#FF5613] py-2 text-xs font-extrabold text-white"
                >
                  Save &amp; Select
                </button>
              </form>
            )}

            <div className="max-h-60 space-y-2 overflow-y-auto">
              {addresses.map((addr) => {
                const isSelected = addr.id === activeAddressId;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => {
                      setActiveAddressId(addr.id);
                      setIsLocationOpen(false);
                      showToast(`Location set to ${addr.label}`);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-orange-500 bg-orange-50/60'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5613]" />
                      <div>
                        <div className="text-xs font-extrabold text-slate-900">
                          {addr.label}{' '}
                          <span className="ml-1 font-bold text-orange-700">· {addr.eta}</span>
                        </div>
                        <div className="text-xs text-slate-600">{addr.title}</div>
                        <div className="text-[11px] text-slate-400">{addr.detail}</div>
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
