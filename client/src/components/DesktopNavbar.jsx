import React from 'react';
import {
  Bike,
  ChevronDown,
  MapPin,
  Package,
  ReceiptText,
  Search,
  ShoppingBasket,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'basket', label: 'Basket', icon: ShoppingBasket },
  { id: 'rides', label: 'Rides', icon: Bike },
  { id: 'parcel', label: 'Parcel', icon: Package },
  { id: 'orders', label: 'Orders', icon: ReceiptText },
];

export default function DesktopNavbar() {
  const {
    activeTab,
    navigateTo,
    activeAddress,
    setIsLocationOpen,
    searchQuery,
    setSearchQuery,
    cartCount,
    cartSubtotal,
    setIsCartOpen,
    activeOrdersCount,
    profile,
  } = useApp();

  const handleSearchFocus = () => {
    if (activeTab !== 'basket') navigateTo('basket');
  };

  return (
    <header className="sticky top-0 z-40 hidden border-b border-slate-200/80 bg-white/92 backdrop-blur-xl lg:block">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6">
        {/* Brand + Location */}
        <div className="flex shrink-0 items-center gap-5">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-left group transition-transform hover:scale-[1.02]"
          >
            <BrandLogo size="md" subtitle="Rides · Groceries · Parcel" />
          </button>

          <button
            type="button"
            onClick={() => setIsLocationOpen(true)}
            className="flex max-w-[200px] items-center gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2 text-left transition-colors hover:border-orange-300 hover:bg-orange-50/50"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#FF5613]" />
            <div className="min-w-0">
              <div className="flex items-center gap-1 text-[11px] font-bold text-slate-900">
                <span>{activeAddress.label}</span>
                <span className="rounded bg-orange-100 px-1.5 py-0.2 text-[9px] font-bold text-orange-700">
                  {activeAddress.eta}
                </span>
              </div>
              <p className="truncate text-[11px] text-slate-500">{activeAddress.title}</p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          </button>
        </div>

        {/* Center Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onFocus={handleSearchFocus}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeTab !== 'basket') setActiveTab('basket');
            }}
            placeholder='Search "avocados", "milk", "sourdough"...'
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-2.5 pl-11 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition-all focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/10"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Nav Links */}
        <nav className="flex shrink-0 items-center gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => navigateTo(link.id)}
                className={`relative flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-orange-50 text-orange-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {link.label}
                {link.id === 'orders' && activeOrdersCount > 0 && (
                  <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Actions: Profile & Cart */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => navigateTo('profile')}
            className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all ${
              activeTab === 'profile'
                ? 'border-[#FF5613] bg-orange-50 text-orange-700'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
            }`}
            title={profile.name}
          >
            <User className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="tap-scale flex items-center gap-2.5 rounded-2xl bg-[#FF5613] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-600/25 transition-colors hover:bg-[#ea4508]"
          >
            <div className="relative">
              <ShoppingBasket className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-extrabold text-slate-950">
                  {cartCount}
                </span>
              )}
            </div>
            <span>{cartCount > 0 ? `₹${cartSubtotal}` : 'Cart'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
