import React from 'react';
import {
  ArrowRight,
  Bike,
  ChevronDown,
  Home,
  MapPin,
  Package,
  ReceiptText,
  ShoppingBasket,
  User,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from './BrandLogo';

const BOTTOM_TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'basket', label: 'Basket', icon: ShoppingBasket },
  { id: 'rides', label: 'Rides', icon: Bike },
  { id: 'parcel', label: 'Parcel', icon: Package },
  { id: 'orders', label: 'Orders', icon: ReceiptText },
];

export function MobileAppHeader() {
  const {
    activeTab,
    navigateTo,
    activeAddress,
    setIsLocationOpen,
    walletBalance,
    profile,
  } = useApp();

  const headerTitle = {
    basket: 'Fresh Basket',
    rides: 'Book a Ride',
    parcel: 'Send Parcel',
    orders: 'My Activity',
    profile: 'Account',
  }[activeTab];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 pt-safe backdrop-blur-xl lg:hidden">
      <div className="flex h-15 items-center justify-between gap-3 px-4 py-2.5">
        {activeTab === 'home' ? (
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              aria-label="RideBasket Home"
              className="tap-scale shrink-0"
            >
              <BrandLogo size="sm" showWordmark={false} />
            </button>
            <button
              type="button"
              onClick={() => setIsLocationOpen(true)}
              className="flex min-w-0 flex-1 flex-col text-left"
            >
              <div className="flex items-center gap-1">
                <span className="truncate text-[13px] font-extrabold text-slate-900">
                  {activeAddress.label}
                </span>
                <span className="rounded-md bg-orange-100 px-1.5 py-0.5 text-[9px] font-extrabold text-orange-700">
                  {activeAddress.eta}
                </span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              </div>
              <p className="truncate text-[11px] font-medium text-slate-500">
                {activeAddress.title}
              </p>
            </button>
          </div>
        ) : (
          <div className="flex min-w-0 items-center gap-2.5">
            <BrandLogo size="sm" showWordmark={false} />
            <div className="min-w-0">
              <h1 className="truncate text-base font-extrabold tracking-tight text-slate-900">
                {headerTitle}
              </h1>
              <button
                type="button"
                onClick={() => setIsLocationOpen(true)}
                className="flex items-center gap-1 text-[11px] font-medium text-slate-500"
              >
                <MapPin className="h-3 w-3 text-[#FF5613]" />
                <span className="truncate max-w-[160px]">{activeAddress.title}</span>
              </button>
            </div>
          </div>
        )}

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => navigateTo('profile')}
            className="tap-scale flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50/80 px-2.5 py-1.5 text-[11px] font-bold text-orange-800"
          >
            <Wallet className="h-3.5 w-3.5 text-[#FF5613]" />
            <span>₹{walletBalance}</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('profile')}
            aria-label="Open profile"
            className={`tap-scale flex h-9 w-9 items-center justify-center rounded-full border font-bold text-xs ${
              activeTab === 'profile'
                ? 'border-[#FF5613] bg-[#FF5613] text-white'
                : 'border-slate-200 bg-slate-100 text-slate-700'
            }`}
          >
            {profile.name ? profile.name.charAt(0).toUpperCase() : <User className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileFloatingCartBar() {
  const { cartCount, cartSubtotal, cartSavings, setIsCartOpen, isCartOpen, activeTab } = useApp();

  if (cartCount === 0 || isCartOpen || activeTab === 'rides' || activeTab === 'parcel') {
    return null;
  }

  return (
    <div className="fixed right-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] left-3 z-30 animate-float-up lg:hidden">
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className="tap-scale flex w-full items-center justify-between gap-3 rounded-2xl bg-[#FF5613] px-4 py-3 text-white shadow-xl shadow-orange-950/25 ring-1 ring-white/20"
      >
        <div className="flex items-center gap-3 text-left">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 font-extrabold text-sm">
            {cartCount}
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} · ₹{cartSubtotal}
            </div>
            <div className="text-[11px] font-medium text-orange-100">
              {cartSavings > 0 ? `You save ₹${cartSavings} on this order` : 'Ready for 9-min delivery'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-extrabold">
          <span>View Cart</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </div>
      </button>
    </div>
  );
}

export function MobileBottomNav() {
  const { activeTab, navigateTo, activeOrdersCount, cartCount } = useApp();

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200/80 bg-white/95 pb-safe shadow-[0_-8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl lg:hidden"
    >
      <div className="grid grid-cols-5 px-1.5 py-1.5">
        {BOTTOM_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigateTo(tab.id)}
              className="tap-scale relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 transition-colors"
            >
              <div
                className={`relative flex h-8 w-12 items-center justify-center rounded-full transition-all duration-200 ${
                  isActive ? 'bg-orange-100 text-orange-700' : 'text-slate-500'
                }`}
              >
                <Icon className={`h-[19px] w-[19px] ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />

                {tab.id === 'basket' && cartCount > 0 && (
                  <span className="absolute -top-0.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FF5613] px-1 text-[9px] font-extrabold text-white ring-2 ring-white">
                    {cartCount}
                  </span>
                )}

                {tab.id === 'orders' && activeOrdersCount > 0 && (
                  <span className="absolute top-0.5 right-2 h-2.5 w-2.5 rounded-full bg-amber-500 ring-2 ring-white animate-pulse" />
                )}
              </div>
              <span
                className={`text-[10px] leading-tight transition-colors ${
                  isActive ? 'font-extrabold text-orange-700' : 'font-semibold text-slate-500'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
