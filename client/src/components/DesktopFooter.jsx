import React from 'react';
import {
  ArrowUpRight,
  Clock,
  Download,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from './BrandLogo';

export default function DesktopFooter() {
  const { openBooking, navigateTo, triggerInstallApp } = useApp();

  const scrollToContact = () => {
    navigateTo('home');
    setTimeout(() => {
      const el = document.getElementById('contact-ridebasket');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <footer className="mt-12 hidden border-t border-neutral-800/90 bg-[#110e0c] text-slate-300 lg:block">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="col-span-4 space-y-5">
            <BrandLogo size="md" wordmarkLight subtitle="Smart Logistics" />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Send parcels, couriers, documents, shop stock &amp; heavy loads across Delhi NCR
              and beyond with Bike, EV Scooter, 3-Wheeler &amp; Mini-Truck — all OTP-verified
              and live tracked.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={triggerInstallApp}
                className="inline-flex items-center gap-2 rounded-xl border border-orange-500/40 bg-[#FF5613] px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_8px_22px_rgba(255,86,19,0.28)] transition-colors hover:bg-[#ea4508]"
              >
                <Download className="h-4 w-4" />
                Install RideBasket App
              </button>
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-200 transition-colors hover:border-white/25 hover:text-white"
              >
                Get Quote
                <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5613]" />
              </button>
            </div>
          </div>

          {/* Complete 6-Vehicle Fleet */}
          <div className="col-span-2 space-y-3.5">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-white">
              Vehicles
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {[
                { label: 'Bike Courier', id: 'bike', mode: 'parcel' },
                { label: 'EV Scooter', id: 'ev', mode: 'parcel' },
                { label: '3-Wheeler Cargo', id: 'auto', mode: 'truck' },
                { label: 'Mini-Truck', id: 'truck', mode: 'truck' },
                { label: 'Pickup 8ft', id: 'pickup', mode: 'truck' },
                { label: '14ft Container', id: 'container', mode: 'truck' },
              ].map((v) => (
                <li key={v.id}>
                  <button
                    type="button"
                    onClick={() => openBooking({ vehicleId: v.id, mode: v.mode })}
                    className="transition-colors hover:text-[#FF5613]"
                  >
                    {v.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="col-span-3 space-y-3.5">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="transition-colors hover:text-[#FF5613]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('services')}
                  className="transition-colors hover:text-[#FF5613]"
                >
                  All Services &amp; Rates
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('orders')}
                  className="transition-colors hover:text-[#FF5613]"
                >
                  Track Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('account')}
                  className="transition-colors hover:text-[#FF5613]"
                >
                  Account &amp; Wallet
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="transition-colors hover:text-[#FF5613]"
                >
                  Contact &amp; Bulk Orders
                </button>
              </li>
            </ul>
          </div>

          {/* Support & Headquarters (Fixed Delhi, India — No Personal GPS Leak!) */}
          <div className="col-span-3 space-y-3.5">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-white">
              Support &amp; Office
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF5613]" />
                <span>New Delhi, India</span>
              </p>
              <a
                href="tel:+9118001234567"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#FF5613]" />
                <span>+91 1800 123 4567</span>
              </a>
              <a
                href="mailto:support@ridebasket.in"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#FF5613]" />
                <span>support@ridebasket.in</span>
              </a>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#FF5613]" />
                <span>24×7 Live Dispatch Support</span>
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/[0.06] px-3.5 py-2.5 text-xs font-semibold text-orange-300 ring-1 ring-white/10">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF5613]" />
                OTP-verified pickups &amp; live GPS
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RideBasket Logistics · New Delhi, India. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="cursor-pointer transition-colors hover:text-slate-300">Privacy</span>
            <span className="cursor-pointer transition-colors hover:text-slate-300">Terms</span>
            <span className="cursor-pointer transition-colors hover:text-slate-300">Safety</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
