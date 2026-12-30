import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Download,
  FileText,
  Radio,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function DesktopAppDownloadStrip() {
  const { triggerInstallApp, showToast } = useApp();
  const qrValue =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://ridebasket.in';

  const handleStoreClick = (storeName) => {
    showToast(`Scan the QR code to open RideBasket on ${storeName}.`, 'info');
  };

  return (
    <div className="mt-14 border-t border-slate-200/80 pt-12">
      <div className="grid grid-cols-12 items-center gap-10">
        {/* Left: App Download Copy & Store Buttons */}
        <div className="col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5613]">
            <Smartphone className="h-4 w-4" />
            Get the Mobile App
          </div>

          <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-950 xl:text-3xl">
            Send parcels &amp; track drivers{' '}
            <span className="text-[#FF5613]">right from your phone.</span>
          </h3>

          <p className="text-sm leading-relaxed text-slate-600">
            Get the full native app experience — live GPS pickup, real-time route map,
            WhatsApp receiver tracking, and one-tap rebooking.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {/* Google Play Button */}
            <button
              type="button"
              onClick={() => handleStoreClick('Android / Google Play')}
              className="tap-scale inline-flex items-center gap-3 rounded-2xl bg-[#110e0c] px-5 py-3 text-left text-white shadow-[0_10px_24px_rgba(17,14,12,0.18)] transition-colors hover:bg-neutral-800"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 shrink-0 fill-[#FF5613]"
                aria-hidden="true"
              >
                <path d="M3.609 1.814L13.792 12 3.61 22.186a1.99 1.99 0 01-.61-1.434V3.248c0-.558.23-1.063.609-1.434zm11.24 11.24l2.444 2.444-11.17 6.382 8.726-8.826zm3.78-1.452l2.226 1.272c.696.398.696 1.404 0 1.802l-2.226 1.272-2.707-2.173 2.707-2.173zM6.123 2.12l11.17 6.382-2.444 2.444-8.726-8.826z" />
              </svg>
              <div>
                <div className="text-[9.5px] font-semibold uppercase tracking-wider text-white/65 leading-none">
                  Get it on
                </div>
                <div className="mt-0.5 text-sm font-extrabold leading-none">
                  Google Play
                </div>
              </div>
            </button>

            {/* App Store Button */}
            <button
              type="button"
              onClick={() => handleStoreClick('iPhone / App Store')}
              className="tap-scale inline-flex items-center gap-3 rounded-2xl bg-[#110e0c] px-5 py-3 text-left text-white shadow-[0_10px_24px_rgba(17,14,12,0.18)] transition-colors hover:bg-neutral-800"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 shrink-0 fill-white"
                aria-hidden="true"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.59.68-1.12 1.79-.98 2.84 1.04.08 2.1-.52 2.74-1.3z" />
              </svg>
              <div>
                <div className="text-[9.5px] font-semibold uppercase tracking-wider text-white/65 leading-none">
                  Download on
                </div>
                <div className="mt-0.5 text-sm font-extrabold leading-none">
                  App Store
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={triggerInstallApp}
              className="tap-scale inline-flex items-center gap-2 rounded-2xl border border-orange-200 bg-orange-50/80 px-4 py-3 text-xs font-extrabold text-[#c23306] transition-colors hover:border-[#FF5613] hover:bg-[#FF5613] hover:text-white"
            >
              <Download className="h-4 w-4" />
              <span>Install Web App</span>
            </button>
          </div>
        </div>

        {/* CENTER: Scannable QR Code ("Get Your App · Scan QR Code") */}
        <div className="col-span-3 flex flex-col items-center justify-center text-center">
          <div className="relative flex flex-col items-center rounded-[1.75rem] bg-white p-4 shadow-[0_18px_45px_rgba(17,14,12,0.09)] ring-1 ring-slate-200/80">
            <QRCodeSVG
              value={qrValue}
              size={148}
              level="H"
              includeMargin={false}
              bgColor="#FFFFFF"
              fgColor="#110e0c"
              imageSettings={{
                src: '/mainlogo-dark.png',
                height: 22,
                width: 48,
                excavate: true,
              }}
            />
            <div className="mt-3 text-xs font-extrabold tracking-tight text-slate-950">
              Get Your App
            </div>
            <div className="mt-0.5 text-[10.5px] font-semibold text-[#FF5613]">
              Scan QR Code
            </div>
          </div>
        </div>

        {/* Right: Quick Mobile App Perks (Open Hairline List · No Cards) */}
        <div className="col-span-4 divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
          {[
            {
              icon: Radio,
              title: 'Live Map & ETA',
              desc: 'Track your rider in real time with meter-by-meter updates.',
            },
            {
              icon: ShieldCheck,
              title: '4-Digit OTP Handover',
              desc: 'Safe pickup & drop verification right inside your phone.',
            },
            {
              icon: FileText,
              title: 'Instant Digital Invoices',
              desc: 'Download receipts & share live tracking on WhatsApp.',
            },
          ].map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.title} className="flex items-start gap-3.5 py-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#FF5613]">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <div className="text-sm font-extrabold text-slate-900">
                    {perk.title}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    {perk.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
