import React, { useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  CheckCircle2,
  Download,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VEHICLES } from '../data/logistics';

export default function AppDownloadModal() {
  const {
    isAppDownloadOpen,
    setIsAppDownloadOpen,
    appDownloadContext,
    triggerInstallApp,
    showToast,
  } = useApp();

  const qrValue =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://ridebasket.in';

  useEffect(() => {
    if (!isAppDownloadOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsAppDownloadOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isAppDownloadOpen, setIsAppDownloadOpen]);

  if (!isAppDownloadOpen) return null;

  const matchedVehicle = appDownloadContext?.vehicleId
    ? VEHICLES.find((v) => v.id === appDownloadContext.vehicleId)
    : null;

  const promoCode = appDownloadContext?.promo || null;
  const heading = matchedVehicle
    ? `Book ${matchedVehicle.name} on the RideBasket App`
    : 'Download the RideBasket App to Send Parcels';

  const handleStoreClick = (storeName) => {
    showToast(`Scan the QR code with your phone to get RideBasket on ${storeName}.`, 'info');
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm animate-fade-in"
      onClick={() => setIsAppDownloadOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="rb-download-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-[820px] grid-cols-12 overflow-hidden rounded-[2rem] bg-white shadow-[0_32px_90px_rgba(0,0,0,0.32)] animate-pop-in"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setIsAppDownloadOpen(false)}
          aria-label="Close modal"
          className="tap-scale absolute top-5 right-5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-[#110e0c] hover:text-white"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Left Dark Editorial Guide Column */}
        <div className="relative col-span-6 flex flex-col justify-between overflow-hidden bg-[#110e0c] p-9 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-[#FF5613]/18 blur-3xl"
          />

          <div className="relative z-10 space-y-5">
            <div className="flex items-center gap-2.5">
              <img
                src="/mainlogo.png"
                alt="RideBasket logo"
                className="h-7 w-auto object-contain select-none"
                draggable={false}
              />
              <span className="text-base font-extrabold tracking-tight text-white">
                RideBasket<span className="text-[#FF5613]">.</span>
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5613]/18 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-orange-300 ring-1 ring-orange-500/30">
              <Smartphone className="h-3.5 w-3.5 text-[#FF5613]" />
              Mobile App Required for Booking
            </div>

            <h2
              id="rb-download-modal-title"
              className="text-[1.7rem] font-extrabold leading-[1.16] tracking-tight text-white"
            >
              {heading}
            </h2>

            <p className="text-sm leading-relaxed text-white/70">
              To send parcels, book trucks, and track your delivery partner live with GPS
              and 4-digit OTP safety, download the RideBasket app on your phone.
            </p>

            {promoCode && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-dashed border-orange-400/50 bg-[#FF5613]/12 px-3.5 py-2 text-xs font-bold text-orange-200">
                <span>Apply code in app:</span>
                <span className="font-extrabold tracking-wider text-white">{promoCode}</span>
              </div>
            )}
          </div>

          {/* Crisp 3-Step Flow */}
          <div className="relative z-10 mt-8 space-y-3 border-t border-white/10 pt-6">
            {[
              { step: '01', text: 'Scan the QR code with your phone camera' },
              { step: '02', text: 'Search & install RideBasket from Play Store' },
              { step: '03', text: 'Book parcels or trucks with live OTP tracking' },
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-3 text-xs font-semibold text-white/85">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FF5613] text-[10px] font-extrabold text-white">
                  {item.step}
                </span>
                <span>{item.text}</span>
              </div>
            ))}

            <div className="flex items-center gap-2 pt-2 text-[11px] font-medium text-white/50">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>100% OTP Verified · Instant Invoices · Cash / UPI</span>
            </div>
          </div>
        </div>

        {/* Right Crisp White QR + Store Download Column */}
        <div className="col-span-6 flex flex-col items-center justify-center gap-6 bg-white p-9 text-center">
          {/* Scannable QR Frame */}
          <div className="flex flex-col items-center rounded-[1.75rem] border border-slate-200/80 bg-slate-50/70 p-6 shadow-[0_14px_34px_rgba(15,23,42,0.06)]">
            <div className="rounded-2xl bg-white p-3 shadow-xs ring-1 ring-slate-200/60">
              <QRCodeSVG
                value={qrValue}
                size={168}
                level="H"
                includeMargin={false}
                bgColor="#FFFFFF"
                fgColor="#110e0c"
                imageSettings={{
                  src: '/mainlogo-dark.png',
                  height: 24,
                  width: 52,
                  excavate: true,
                }}
              />
            </div>
            <div className="mt-3.5 text-sm font-extrabold tracking-tight text-slate-950">
              Get Your RideBasket App
            </div>
            <p className="mt-0.5 text-xs font-semibold text-[#FF5613]">
              Point your phone camera to scan QR
            </p>
          </div>

          {/* Store Download Buttons */}
          <div className="w-full space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleStoreClick('Google Play')}
                className="tap-scale flex items-center justify-center gap-2.5 rounded-xl bg-[#110e0c] px-3.5 py-3 text-left text-white transition-colors hover:bg-neutral-800"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 fill-[#FF5613]"
                  aria-hidden="true"
                >
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a1.99 1.99 0 01-.61-1.434V3.248c0-.558.23-1.063.609-1.434zm11.24 11.24l2.444 2.444-11.17 6.382 8.726-8.826zm3.78-1.452l2.226 1.272c.696.398.696 1.404 0 1.802l-2.226 1.272-2.707-2.173 2.707-2.173zM6.123 2.12l11.17 6.382-2.444 2.444-8.726-8.826z" />
                </svg>
                <div>
                  <div className="text-[8.5px] font-semibold uppercase tracking-wider text-white/60 leading-none">
                    Get it on
                  </div>
                  <div className="mt-0.5 text-xs font-extrabold leading-none">
                    Google Play
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleStoreClick('App Store')}
                className="tap-scale flex items-center justify-center gap-2.5 rounded-xl bg-[#110e0c] px-3.5 py-3 text-left text-white transition-colors hover:bg-neutral-800"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 fill-white"
                  aria-hidden="true"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.59.68-1.12 1.79-.98 2.84 1.04.08 2.1-.52 2.74-1.3z" />
                </svg>
                <div>
                  <div className="text-[8.5px] font-semibold uppercase tracking-wider text-white/60 leading-none">
                    Download on
                  </div>
                  <div className="mt-0.5 text-xs font-extrabold leading-none">
                    App Store
                  </div>
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={triggerInstallApp}
              className="tap-scale flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-orange-50/80 py-2.5 text-xs font-extrabold text-[#c23306] transition-colors hover:border-[#FF5613] hover:bg-[#FF5613] hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Install Web App Directly</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Free download · Works on Android &amp; iPhone</span>
          </div>
        </div>
      </div>
    </div>
  );
}
