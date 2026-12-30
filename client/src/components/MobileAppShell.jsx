import React from 'react';
import {
  Bell,
  ChevronDown,
  Home,
  LayoutGrid,
  Loader2,
  ReceiptText,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from './BrandLogo';

const BOTTOM_TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'services', label: 'Services', icon: LayoutGrid },
  { id: 'orders', label: 'Orders', icon: ReceiptText },
  { id: 'account', label: 'Account', icon: User },
];

export function MobileAppHeader() {
  const {
    activeTab,
    activeAddress,
    isLocating,
    setIsLocationOpen,
    setIsInboxOpen,
    unreadCount,
  } = useApp();

  const isHome = activeTab === 'home';

  const titles = {
    services: 'All Services',
    booking: 'Book Delivery',
    orders: 'My Orders',
    account: 'Account',
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 pt-safe backdrop-blur-xl lg:hidden">
      <div className="flex h-[62px] items-center justify-between gap-2.5 px-4">
        {isHome ? (
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <BrandLogo size="sm" showWordmark={false} />

            <button
              type="button"
              onClick={() => setIsLocationOpen(true)}
              className="flex min-w-0 flex-1 items-center gap-1.5 text-left"
            >
              {isLocating ? (
                <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#FF5613]" />
              ) : (
                <span className="relative flex h-3 w-3 shrink-0 items-center justify-center">
                  {activeAddress.isLive && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5613]/60" />
                  )}
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF5613] ring-[3px] ring-orange-100" />
                </span>
              )}

              <span className="truncate text-[14.5px] font-extrabold tracking-tight text-slate-900">
                {isLocating ? 'Detecting location...' : activeAddress.short || activeAddress.title}
              </span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-500" />
            </button>
          </div>
        ) : (
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <BrandLogo size="sm" showWordmark={false} />
            <div className="min-w-0">
              <h1 className="truncate text-[16px] font-extrabold tracking-tight text-slate-900">
                {titles[activeTab] || 'RideBasket'}
              </h1>
              <button
                type="button"
                onClick={() => setIsLocationOpen(true)}
                className="flex items-center gap-1 text-[11px] font-semibold text-slate-500"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5613]" />
                <span className="max-w-[180px] truncate">{activeAddress.short || activeAddress.title}</span>
              </button>
            </div>
          </div>
        )}

        {/* Right Inbox Button (Matches mockup exactly!) */}
        <button
          type="button"
          onClick={() => setIsInboxOpen(true)}
          aria-label="Open Inbox"
          className="tap-scale relative flex shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 text-slate-700 hover:bg-slate-50"
        >
          <div className="relative">
            <Bell className="h-[20px] w-[20px] stroke-[2]" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#FF5613] ring-2 ring-white" />
            )}
          </div>
          <span className="text-[10px] font-bold leading-none text-slate-500">Inbox</span>
        </button>
      </div>
    </header>
  );
}

export function MobileBottomNav() {
  const { activeTab, navigateTo, activeOrdersCount } = useApp();

  const resolvedTab = activeTab === 'booking' ? 'services' : activeTab;

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200/80 bg-white/98 pb-safe shadow-[0_-6px_26px_rgba(15,23,42,0.05)] backdrop-blur-xl lg:hidden"
    >
      <div className="grid grid-cols-4 px-2 py-1.5">
        {BOTTOM_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = resolvedTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigateTo(tab.id)}
              className="tap-scale relative flex flex-col items-center justify-center gap-1 rounded-2xl py-1.5"
            >
              <div className="relative">
                <Icon
                  className={`h-[22px] w-[22px] transition-colors ${
                    isActive
                      ? tab.id === 'home'
                        ? 'fill-[#FF5613] text-[#FF5613] stroke-[1.8]'
                        : 'text-[#FF5613] stroke-[2.5]'
                      : 'text-slate-400 stroke-[1.9]'
                  }`}
                />
                {tab.id === 'orders' && activeOrdersCount > 0 && (
                  <span className="absolute -top-0.5 -right-1 h-2.5 w-2.5 rounded-full bg-[#FF5613] ring-2 ring-white animate-pulse" />
                )}
              </div>
              <span
                className={`text-[10.5px] leading-tight transition-colors ${
                  isActive ? 'font-extrabold text-[#FF5613]' : 'font-semibold text-slate-400'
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
