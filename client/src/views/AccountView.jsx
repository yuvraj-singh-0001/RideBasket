import React, { useState } from 'react';
import {
  Check,
  Download,
  LocateFixed,
  MapPin,
  Play,
  Plus,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AccountView({ onReplaySplash }) {
  const {
    profile,
    setProfile,
    walletBalance,
    topUpWallet,
    addresses,
    activeAddress,
    selectAddress,
    setIsLocationOpen,
    detectLiveLocation,
    isLocating,
    triggerInstallApp,
    orders,
    showToast,
  } = useApp();

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);

  const handleSave = (e) => {
    e.preventDefault();
    setProfile({
      name: form.name.trim() || profile.name,
      email: form.email.trim() || profile.email,
      phone: form.phone.trim() || profile.phone,
    });
    setEditing(false);
    showToast('Profile updated!');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 pt-4 pb-8 lg:px-6 lg:pt-8">
      {/* Hero Card */}
      <div className="rounded-3xl bg-gradient-to-br from-[#110e0c] via-[#1c1512] to-[#3a1a0e] p-6 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-15 w-15 items-center justify-center rounded-2xl bg-[#FF5613] text-2xl font-extrabold text-white shadow-lg">
              {profile.name ? profile.name.charAt(0).toUpperCase() : 'R'}
            </div>
            <div>
              <h1 className="text-xl font-extrabold">{profile.name}</h1>
              <p className="text-xs text-white/75">{profile.phone}</p>
              <p className="text-xs text-orange-300">{profile.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setForm(profile);
              setEditing((v) => !v);
            }}
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
          >
            {editing ? 'Close' : 'Edit Profile'}
          </button>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center">
          <div>
            <div className="text-lg font-extrabold">{orders.length}</div>
            <div className="text-[11px] text-white/60">Deliveries</div>
          </div>
          <div>
            <div className="text-lg font-extrabold text-orange-400">₹{walletBalance}</div>
            <div className="text-[11px] text-white/60">Wallet</div>
          </div>
          <div>
            <div className="text-lg font-extrabold">4.9★</div>
            <div className="text-[11px] text-white/60">Rating</div>
          </div>
        </div>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="animate-pop-in space-y-3 rounded-3xl border border-slate-200 bg-white p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full Name"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold focus:border-[#FF5613] focus:bg-white focus:outline-none"
            />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Gmail"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold focus:border-[#FF5613] focus:bg-white focus:outline-none"
            />
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Phone"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold focus:border-[#FF5613] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="rounded-xl bg-[#FF5613] px-5 py-2 text-xs font-extrabold text-white">
              Save Changes
            </button>
          </div>
        </form>
      )}

      {/* Wallet */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-100 text-[#FF5613]">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">RideBasket Wallet</h2>
              <p className="text-xs text-slate-500">1-tap payment for parcels &amp; trucks</p>
            </div>
          </div>
          <div className="text-2xl font-extrabold text-[#FF5613]">₹{walletBalance}</div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {[250, 500, 1000].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => topUpWallet(amt)}
              className="tap-scale inline-flex items-center gap-1 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-extrabold text-[#FF5613]"
            >
              <Plus className="h-3.5 w-3.5" /> Add ₹{amt}
            </button>
          ))}
        </div>
      </div>

      {/* Live GPS & Saved Addresses */}
      <div className="space-y-3 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">Pickup Addresses</h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => detectLiveLocation({ silent: false })}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#FF5613]"
            >
              <LocateFixed className={`h-3.5 w-3.5 ${isLocating ? 'animate-spin' : ''}`} />
              Live GPS
            </button>
            <button
              type="button"
              onClick={() => setIsLocationOpen(true)}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-600"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {addresses.map((addr) => {
            const isActive = activeAddress.id === addr.id;
            return (
              <button
                key={addr.id}
                type="button"
                onClick={() => selectAddress(addr)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left ${
                  isActive ? 'border-[#FF5613] bg-orange-50/50' : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${isActive ? 'text-[#FF5613]' : 'text-slate-400'}`} />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-extrabold text-slate-900">{addr.title}</div>
                    <div className="truncate text-xs text-slate-500">{addr.detail}</div>
                  </div>
                </div>
                {isActive && <Check className="h-4 w-4 shrink-0 text-[#FF5613]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* App Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF5613] text-white">
            <Smartphone className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">RideBasket Mobile App</h3>
            <p className="text-xs text-slate-600">Replay intro or install to home screen</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {onReplaySplash && (
            <button
              type="button"
              onClick={onReplaySplash}
              className="tap-scale inline-flex items-center gap-1.5 rounded-xl bg-[#110e0c] px-4 py-2 text-xs font-extrabold text-white"
            >
              <Play className="h-3.5 w-3.5 fill-[#FF5613] text-[#FF5613]" /> Replay Intro
            </button>
          )}
          <button
            type="button"
            onClick={triggerInstallApp}
            className="tap-scale inline-flex items-center gap-1.5 rounded-xl bg-[#FF5613] px-4 py-2 text-xs font-extrabold text-white"
          >
            <Download className="h-3.5 w-3.5" /> Install App
          </button>
        </div>
      </div>
    </div>
  );
}
