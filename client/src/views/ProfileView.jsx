import React, { useState } from 'react';
import {
  Check,
  Download,
  MapPin,
  Play,
  Plus,
  ShieldCheck,
  Smartphone,
  User,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProfileView({ onReplaySplash }) {
  const {
    profile,
    setProfile,
    walletBalance,
    topUpWallet,
    addresses,
    activeAddressId,
    setActiveAddressId,
    setIsLocationOpen,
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
      phone: form.phone.trim() || profile.phone,
      email: form.email.trim() || profile.email,
    });
    setEditing(false);
    showToast('Profile updated!');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 pt-3 pb-8 lg:space-y-6 lg:px-6 lg:pt-8">
      {/* User Hero Card */}
      <div className="rounded-3xl bg-gradient-to-br from-black via-neutral-950 to-orange-950 p-6 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500 text-2xl font-extrabold text-slate-950 shadow-lg">
              {profile.name ? profile.name.charAt(0).toUpperCase() : <User className="h-7 w-7" />}
            </div>
            <div>
              <h1 className="text-xl font-extrabold">{profile.name}</h1>
              <p className="text-xs text-slate-300">{profile.phone}</p>
              <p className="text-xs text-orange-300">{profile.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setForm(profile);
              setEditing((v) => !v);
            }}
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm hover:bg-white/20"
          >
            {editing ? 'Close' : 'Edit Profile'}
          </button>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center">
          <div>
            <div className="text-lg font-extrabold">{orders.length}</div>
            <div className="text-[11px] text-slate-400">Total Trips &amp; Orders</div>
          </div>
          <div>
            <div className="text-lg font-extrabold text-orange-400">₹{walletBalance}</div>
            <div className="text-[11px] text-slate-400">Wallet Balance</div>
          </div>
          <div>
            <div className="text-lg font-extrabold">4.9★</div>
            <div className="text-[11px] text-slate-400">Member Rating</div>
          </div>
        </div>
      </div>

      {/* Edit Profile Form */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="animate-pop-in space-y-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <h2 className="text-sm font-extrabold text-slate-900">Update Details</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full name"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-orange-500 focus:bg-white focus:outline-none"
            />
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Phone number"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-orange-500 focus:bg-white focus:outline-none"
            />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email address"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-orange-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-xl bg-[#FF5613] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#ea4508]"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}

      {/* Wallet Card */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">RideBasket Wallet</h2>
              <p className="text-xs text-slate-500">1-tap checkout for rides &amp; groceries</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-extrabold text-orange-700">₹{walletBalance}</div>
            <div className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
              Available
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {[250, 500, 1000].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => topUpWallet(amt)}
              className="tap-scale inline-flex items-center gap-1 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-extrabold text-orange-800 hover:bg-orange-100"
            >
              <Plus className="h-3.5 w-3.5" />
              Add ₹{amt}
            </button>
          ))}
        </div>
      </div>

      {/* Saved Addresses */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">Saved Addresses</h2>
          <button
            type="button"
            onClick={() => setIsLocationOpen(true)}
            className="inline-flex items-center gap-1 text-xs font-bold text-orange-700 hover:text-orange-800"
          >
            <Plus className="h-3.5 w-3.5" />
            Add new
          </button>
        </div>

        <div className="space-y-2.5">
          {addresses.map((addr) => {
            const isActive = addr.id === activeAddressId;
            return (
              <button
                key={addr.id}
                type="button"
                onClick={() => {
                  setActiveAddressId(addr.id);
                  showToast(`Switched delivery address to ${addr.label}`);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                  isActive
                    ? 'border-orange-500 bg-orange-50/70'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <MapPin
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isActive ? 'text-[#FF5613]' : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                      <span>{addr.label}</span>
                      <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-orange-700 border border-orange-100">
                        {addr.eta}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{addr.title}</p>
                    <p className="text-[11px] text-slate-400">{addr.detail}</p>
                  </div>
                </div>
                {isActive && (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5613] text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Install Mobile App & Replay Splash Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 p-5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FF5613] text-white">
            <Smartphone className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">Install as Mobile App</h3>
            <p className="text-xs text-slate-600">
              Add RideBasket to your phone home screen for full-screen native launch.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {onReplaySplash && (
            <button
              type="button"
              onClick={onReplaySplash}
              className="tap-scale inline-flex items-center gap-1.5 rounded-xl border border-slate-900 bg-black px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-neutral-800"
            >
              <Play className="h-3.5 w-3.5 fill-[#FF5613] text-[#FF5613]" />
              Replay Splash
            </button>
          )}
          <button
            type="button"
            onClick={triggerInstallApp}
            className="tap-scale inline-flex items-center gap-2 rounded-xl bg-[#FF5613] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-orange-600"
          >
            <Download className="h-4 w-4" />
            Install App
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
        <ShieldCheck className="h-4 w-4 text-[#FF5613]" />
        Demo mode · Data stays safely in your browser localStorage
      </div>
    </div>
  );
}
