import React from 'react';
import { Download, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from './BrandLogo';

export default function DesktopFooter() {
  const { openBooking, navigateTo, triggerInstallApp, activeAddress } = useApp();

  return (
    <footer className="mt-16 hidden border-t border-neutral-800 bg-[#110e0c] text-slate-300 lg:block">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-4 space-y-4">
            <BrandLogo size="md" wordmarkLight subtitle="Smart Logistics" />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Send parcels, couriers, documents, shop stock &amp; heavy loads across your city with
              Bike, EV Scooter, 3-Wheeler &amp; Mini-Truck — all OTP-verified and live tracked.
            </p>
            <button
              type="button"
              onClick={triggerInstallApp}
              className="inline-flex items-center gap-2 rounded-xl border border-orange-500/40 bg-orange-500/10 px-4 py-2.5 text-sm font-semibold text-orange-300 hover:bg-orange-500/20"
            >
              <Download className="h-4 w-4" />
              Install RideBasket App
            </button>
          </div>

          <div className="col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white">Vehicles</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button type="button" onClick={() => openBooking({ vehicleId: 'bike', mode: 'parcel' })} className="hover:text-orange-400">
                  Bike Courier
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openBooking({ vehicleId: 'ev', mode: 'parcel' })} className="hover:text-orange-400">
                  EV Scooter
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openBooking({ vehicleId: 'auto', mode: 'truck' })} className="hover:text-orange-400">
                  3-Wheeler Cargo
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openBooking({ vehicleId: 'truck', mode: 'truck' })} className="hover:text-orange-400">
                  Mini-Truck
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button type="button" onClick={() => navigateTo('home')} className="hover:text-orange-400">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('services')} className="hover:text-orange-400">
                  All Services &amp; Rates
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('orders')} className="hover:text-orange-400">
                  Track Orders
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('account')} className="hover:text-orange-400">
                  Account &amp; Wallet
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white">Support</h4>
            <div className="space-y-2.5 text-sm text-slate-400">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#FF5613]" />
                {activeAddress.short || activeAddress.title}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#FF5613]" />
                +91 1800 120 8844 (24×7)
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#FF5613]" />
                support@ridebasket.app
              </p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-orange-300 ring-1 ring-white/10">
                <ShieldCheck className="h-4 w-4" />
                OTP-verified pickups &amp; transit cover
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RideBasket Logistics. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Safety</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
