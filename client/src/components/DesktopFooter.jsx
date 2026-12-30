import React from 'react';
import { Download, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from './BrandLogo';

export default function DesktopFooter() {
  const { navigateTo, triggerInstallApp } = useApp();

  return (
    <footer className="mt-16 hidden border-t border-slate-800 bg-slate-950 text-slate-300 lg:block">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="col-span-4 space-y-4">
            <BrandLogo size="md" wordmarkLight />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              One everyday super-app for 10-minute fresh grocery delivery, instant bike &amp; cab rides,
              and OTP-verified city parcel dispatch. Built to feel like a native app on your phone
              and a full website on desktop.
            </p>
            <button
              type="button"
              onClick={triggerInstallApp}
              className="inline-flex items-center gap-2 rounded-xl border border-orange-500/40 bg-orange-500/10 px-4 py-2.5 text-sm font-semibold text-orange-300 transition-colors hover:bg-orange-500/20"
            >
              <Download className="h-4 w-4" />
              Install RideBasket App
            </button>
          </div>

          {/* Services */}
          <div className="col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white">Services</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button type="button" onClick={() => navigateTo('basket')} className="hover:text-orange-400">
                  10-Min Grocery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('rides')} className="hover:text-orange-400">
                  Bike, Auto &amp; Cab
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('parcel')} className="hover:text-orange-400">
                  Parcel Express
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('orders')} className="hover:text-orange-400">
                  Live Tracking
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white">Top Aisles</h4>
            <ul className="grid grid-cols-2 gap-y-2.5 text-sm text-slate-400">
              <li>
                <button type="button" onClick={() => navigateTo('basket', { category: 'produce' })} className="hover:text-orange-400">
                  Fresh Produce
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('basket', { category: 'dairy' })} className="hover:text-orange-400">
                  Dairy &amp; Eggs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('basket', { category: 'bakery' })} className="hover:text-orange-400">
                  Artisan Bakery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('basket', { category: 'snacks' })} className="hover:text-orange-400">
                  Snacks &amp; Crunch
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('basket', { category: 'drinks' })} className="hover:text-orange-400">
                  Cold Drinks
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('basket', { category: 'pantry' })} className="hover:text-orange-400">
                  Instant Pantry
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white">City Hub &amp; Support</h4>
            <div className="space-y-2.5 text-sm text-slate-400">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange-400" />
                Indiranagar 100ft Rd, Bengaluru
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-orange-400" />
                +91 1800 120 8844 (24×7)
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-orange-400" />
                care@ridebasket.app
              </p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-xs font-medium text-orange-300 ring-1 ring-slate-800">
                <ShieldCheck className="h-4 w-4" />
                OTP-verified rides &amp; freshness guarantee
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-slate-800/80 pt-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RideBasket Technologies. Demo built with React &amp; Tailwind CSS.</p>
          <div className="flex items-center gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Safety</span>
            <span>Captain Partner</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
