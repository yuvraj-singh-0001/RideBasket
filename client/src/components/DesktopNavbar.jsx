import React from 'react';
import {
  ArrowRight,
  Bell,
  ChevronDown,
  Loader2,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'orders', label: 'Orders' },
  { id: 'account', label: 'Account' },
];

export default function DesktopNavbar() {
  const {
    activeTab,
    navigateTo,
    openBooking,
    activeAddress,
    isLocating,
    setIsLocationOpen,
    setIsInboxOpen,
    unreadCount,
    activeOrdersCount,
    profile,
  } = useApp();

  const resolvedTab = activeTab === 'booking' ? 'services' : activeTab;

  return (
    <header className="sticky top-0 z-40 hidden border-b border-slate-200/80 bg-white/95 backdrop-blur-xl lg:block">
      <div className="mx-auto flex h-[58px] max-w-7xl items-center justify-between gap-5 px-6">
        <div className="flex shrink-0 items-center gap-4">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-left transition-transform hover:scale-[1.02]"
          >
            <BrandLogo size="sm" subtitle="Parcel · Courier · Trucks" />
          </button>

          <button
            type="button"
            onClick={() => setIsLocationOpen(true)}
            className="flex max-w-[240px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-1.5 text-left transition-colors hover:border-orange-300 hover:bg-orange-50/40"
          >
            {isLocating ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#FF5613]" />
            ) : (
              <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
                {activeAddress.isLive && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5613]/60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5613]" />
              </span>
            )}
            <div className="min-w-0 leading-tight">
              <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                {activeAddress.isLive ? 'Live GPS' : 'Pickup'}
              </div>
              <p className="truncate text-[11.5px] font-extrabold text-slate-900">
                {isLocating ? 'Detecting...' : activeAddress.short || activeAddress.title}
              </p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          </button>
        </div>

        <nav className="flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = resolvedTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => navigateTo(link.id)}
                className={`relative flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[13px] font-bold transition-all ${
                  isActive
                    ? 'bg-orange-50 text-[#FF5613]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {link.label}
                {link.id === 'orders' && activeOrdersCount > 0 && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5613] animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsInboxOpen(true)}
            aria-label="Open Inbox"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:bg-orange-50/40"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#FF5613] ring-2 ring-white" />
            )}
          </button>

          <button
            type="button"
            onClick={() => navigateTo('account')}
            className="flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-[13px] font-bold text-slate-800 hover:border-slate-300"
          >
            <User className="h-3.5 w-3.5 text-[#FF5613]" />
            <span className="max-w-[96px] truncate">{profile.name.split(' ')[0]}</span>
          </button>

          <button
            type="button"
            onClick={() => openBooking({ vehicleId: 'bike', mode: 'parcel' })}
            className="tap-scale flex h-9 items-center gap-1.5 rounded-xl bg-[#FF5613] px-4 text-[13px] font-extrabold text-white shadow-sm shadow-orange-600/20 transition-colors hover:bg-[#ea4508]"
          >
            <span>Send Parcel</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
