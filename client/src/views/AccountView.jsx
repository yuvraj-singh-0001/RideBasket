import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Download,
  LocateFixed,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  Plus,
  QrCode,
  ShieldCheck,
  Smartphone,
  Star,
  User,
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
    navigateTo,
    openBooking,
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
    showToast('Profile updated!', 'success');
  };

  const recentOrders = orders.slice(0, 3);

  return (
    <>
      {/* ================= MOBILE ACCOUNT VIEW (< lg) — 100% LOCKED ================= */}
      <div className="mx-auto max-w-4xl space-y-5 px-4 pt-4 pb-8 lg:hidden">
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
                  <div className="flex min-w-0 items-start gap-3">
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
                <LogOut className="h-3.5 w-3.5 text-[#FF5613]" /> Switch Account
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

      {/* ================= DESKTOP RESPONSIVE ACCOUNT DASHBOARD (>= lg) ================= */}
      <div className="mx-auto hidden max-w-7xl space-y-8 px-6 pt-10 pb-14 lg:block">
        {/* Top Page Title Bar */}
        <div className="flex items-end justify-between gap-6 border-b border-slate-200/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5613]">
              <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
              My Account
            </div>
            <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-950 xl:text-4xl">
              Account &amp; Preferences
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Manage your profile details, wallet balance, saved pickup addresses, and orders.
            </p>
          </div>

          {onReplaySplash && (
            <button
              type="button"
              onClick={onReplaySplash}
              className="tap-scale inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-extrabold text-slate-700 shadow-xs transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out / Switch Account</span>
            </button>
          )}
        </div>

        {/* 12-Column Responsive Split Dashboard */}
        <div className="grid grid-cols-12 items-start gap-8">
          {/* LEFT SIDEBAR: Profile Card + Mobile App Card */}
          <aside className="sticky top-[82px] col-span-4 space-y-6">
            {/* Dark Obsidian Profile Summary */}
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#110e0c] via-[#1c1512] to-[#3a1a0e] p-7 text-white shadow-[0_20px_50px_rgba(17,14,12,0.16)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#FF5613]/20 blur-3xl"
              />

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FF5613] text-3xl font-extrabold text-white shadow-[0_14px_30px_rgba(255,86,19,0.4)]">
                  {profile.name ? profile.name.charAt(0).toUpperCase() : 'R'}
                </div>

                <h2 className="mt-4 text-xl font-extrabold tracking-tight text-white">
                  {profile.name}
                </h2>
                <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                  <ShieldCheck className="h-3 w-3" />
                  Verified Account
                </div>

                <div className="mt-5 w-full space-y-2 border-t border-white/10 pt-4 text-left text-xs text-white/80">
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#FF5613]" />
                    <span className="truncate font-semibold">{profile.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#FF5613]" />
                    <span className="truncate font-semibold">{profile.email}</span>
                  </div>
                </div>

                {/* Stats Row */}
                <div className="mt-5 grid w-full grid-cols-3 gap-2 rounded-2xl bg-white/[0.06] p-3 text-center ring-1 ring-white/10">
                  <div>
                    <div className="text-lg font-extrabold text-white">{orders.length}</div>
                    <div className="text-[10.5px] text-white/60">Deliveries</div>
                  </div>
                  <div>
                    <div className="text-lg font-extrabold text-orange-400">₹{walletBalance}</div>
                    <div className="text-[10.5px] text-white/60">Wallet</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-0.5 text-lg font-extrabold text-white">
                      4.9 <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    </div>
                    <div className="text-[10.5px] text-white/60">Rating</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setForm(profile);
                    setEditing((v) => !v);
                  }}
                  className="tap-scale mt-5 w-full rounded-xl bg-white py-3 text-xs font-extrabold text-[#110e0c] transition-colors hover:bg-orange-50 hover:text-[#FF5613]"
                >
                  {editing ? 'Close Editor' : 'Edit Profile Details'}
                </button>
              </div>
            </div>

            {/* Mobile App Shortcut Card */}
            <div className="space-y-4 rounded-[2rem] border border-orange-200/80 bg-gradient-to-br from-orange-50 to-amber-50/70 p-6">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FF5613] text-white shadow-sm">
                  <Smartphone className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-slate-950">RideBasket Mobile App</h3>
                  <p className="text-xs font-medium text-slate-600">
                    Scan QR to book &amp; track parcels live
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => openBooking({ mode: 'parcel', vehicleId: 'bike' })}
                  className="tap-scale inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#110e0c] px-3 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-neutral-800"
                >
                  <QrCode className="h-3.5 w-3.5 text-[#FF5613]" />
                  <span>Scan QR</span>
                </button>
                <button
                  type="button"
                  onClick={triggerInstallApp}
                  className="tap-scale inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FF5613] px-3 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#ea4508]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Install</span>
                </button>
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN WORKSPACE */}
          <div className="col-span-8 space-y-6">
            {/* Inline Edit Profile Panel */}
            {editing && (
              <form
                onSubmit={handleSave}
                className="animate-pop-in space-y-5 rounded-[2rem] border border-orange-200 bg-white p-7 shadow-[0_14px_38px_rgba(255,86,19,0.08)]"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h2 className="text-lg font-extrabold text-slate-950">Edit Profile Details</h2>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="text-xs font-bold text-slate-400 hover:text-slate-700"
                  >
                    Cancel
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      Full Name
                    </label>
                    <div className="flex h-12 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 focus-within:border-[#FF5613] focus-within:bg-white">
                      <User className="h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Full Name"
                        className="h-full w-full bg-transparent text-sm font-semibold text-slate-900 outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      Email / Gmail
                    </label>
                    <div className="flex h-12 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 focus-within:border-[#FF5613] focus-within:bg-white">
                      <Mail className="h-4 w-4 text-slate-400" />
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@gmail.com"
                        className="h-full w-full bg-transparent text-sm font-semibold text-slate-900 outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      Mobile Number
                    </label>
                    <div className="flex h-12 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 focus-within:border-[#FF5613] focus-within:bg-white">
                      <Phone className="h-4 w-4 text-slate-400" />
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="h-full w-full bg-transparent text-sm font-semibold text-slate-900 outline-none"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="tap-scale rounded-xl bg-[#FF5613] px-6 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#ea4508]"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}

            {/* RideBasket Wallet Card */}
            <section className="rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-[0_8px_28px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#FF5613]">
                    <Wallet className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-950">RideBasket Wallet</h2>
                    <p className="text-sm font-medium text-slate-500">
                      Instant 1-tap checkout for parcels, couriers &amp; mini-trucks
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Available Balance
                  </div>
                  <div className="text-3xl font-extrabold tracking-tight text-[#FF5613]">
                    ₹{walletBalance}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                <span className="text-xs font-bold text-slate-400">Quick top-up:</span>
                {[250, 500, 1000, 2000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => topUpWallet(amt)}
                    className="tap-scale inline-flex items-center gap-1 rounded-xl border border-orange-200 bg-orange-50/70 px-4 py-2 text-xs font-extrabold text-[#c23306] transition-colors hover:border-[#FF5613] hover:bg-[#FF5613] hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add ₹{amt}
                  </button>
                ))}
              </div>
            </section>

            {/* Saved Pickup Addresses (Spacious 2-Column Grid) */}
            <section className="space-y-5 rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-[0_8px_28px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-950">Saved Pickup Addresses</h2>
                  <p className="text-xs font-medium text-slate-500">
                    Choose your default pickup location for faster booking
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => detectLiveLocation({ silent: false })}
                    className="tap-scale inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-extrabold text-[#FF5613] transition-colors hover:bg-orange-100"
                  >
                    <LocateFixed className={`h-3.5 w-3.5 ${isLocating ? 'animate-spin' : ''}`} />
                    <span>Live GPS</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsLocationOpen(true)}
                    className="tap-scale inline-flex items-center gap-1.5 rounded-xl bg-[#110e0c] px-3.5 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#FF5613]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add New</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {addresses.map((addr) => {
                  const isActive = activeAddress.id === addr.id;
                  return (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => selectAddress(addr)}
                      className={`group flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                        isActive
                          ? 'border-[#FF5613] bg-orange-50/50 ring-2 ring-orange-100'
                          : 'border-slate-200/80 bg-slate-50/50 hover:border-orange-300 hover:bg-white'
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            isActive
                              ? 'bg-[#FF5613] text-white'
                              : 'bg-white text-slate-400 ring-1 ring-slate-200 group-hover:text-[#FF5613]'
                          }`}
                        >
                          <MapPin className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="truncate text-sm font-extrabold text-slate-950">
                              {addr.title}
                            </span>
                            {isActive && (
                              <span className="rounded-full bg-[#FF5613]/15 px-2 py-0.5 text-[9.5px] font-extrabold uppercase text-[#c23306]">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                            {addr.detail}
                          </p>
                        </div>
                      </div>
                      {isActive && <Check className="mt-1 h-4 w-4 shrink-0 text-[#FF5613]" />}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Recent Deliveries Snapshot */}
            <section className="space-y-4 rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-[0_8px_28px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Package className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-950">Recent Deliveries</h2>
                    <p className="text-xs font-medium text-slate-500">
                      Quick overview of your latest parcel &amp; truck orders
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('orders')}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FF5613] hover:underline"
                >
                  View all ({orders.length})
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {recentOrders.length === 0 ? (
                <p className="py-4 text-center text-sm font-medium text-slate-400">
                  No deliveries yet.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 border-t border-slate-100">
                  {recentOrders.map((o) => (
                    <div key={o.id} className="flex items-center justify-between gap-4 py-3.5">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-slate-950">
                            {o.vehicleName || 'RideBasket Delivery'}
                          </span>
                          <span className="text-[11px] font-bold text-slate-400">{o.id}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                              o.status === 'active'
                                ? 'bg-orange-50 text-[#c23306]'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {o.status === 'active' ? 'Live' : 'Delivered'}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {o.pickupText || o.pickup} → {o.dropText || o.drop}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-sm font-extrabold text-slate-950">₹{o.total}</div>
                        <div className="text-[10.5px] font-medium text-slate-400">
                          {o.payment || 'Online'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
