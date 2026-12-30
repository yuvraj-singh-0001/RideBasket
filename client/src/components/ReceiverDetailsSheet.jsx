import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Contact,
  Loader2,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ReceiverDetailsSheet({ isOpen, onClose, onSaveAndContinue }) {
  const { bookingReceiver, savedReceivers, saveReceiver, showToast } = useApp();

  const [name, setName] = useState(bookingReceiver?.name || '');
  const [phone, setPhone] = useState(bookingReceiver?.phone || '');
  const [payer, setPayer] = useState(bookingReceiver?.payer || 'sender');
  const [saveForLater, setSaveForLater] = useState(true);
  const [errors, setErrors] = useState({});
  const [showSavedList, setShowSavedList] = useState(false);
  // 'idle' | 'saving' | 'saved'
  const [btnState, setBtnState] = useState('idle');

  // Sync latest receiver when sheet opens & ensure keyboard does NOT auto-open
  useEffect(() => {
    if (!isOpen) return;
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setName(bookingReceiver?.name || '');
    setPhone(bookingReceiver?.phone || '');
    setPayer(bookingReceiver?.payer || 'sender');
    setErrors({});
    setBtnState('idle');
  }, [isOpen, bookingReceiver]);

  if (!isOpen) return null;

  const cleanPhone = phone.replace(/\D/g, '').slice(0, 10);
  const isPhoneValid = cleanPhone.length === 10;

  const handlePickContact = async () => {
    if (navigator.contacts && typeof navigator.contacts.select === 'function') {
      try {
        const picked = await navigator.contacts.select(['name', 'tel'], { multiple: false });
        if (picked && picked[0]) {
          const contactName = picked[0].name?.[0] || '';
          const rawTel = picked[0].tel?.[0] || '';
          const digits = rawTel.replace(/\D/g, '').slice(-10);
          if (contactName) setName(contactName);
          if (digits) setPhone(digits);
          setErrors({});
          showToast('Contact filled automatically!');
          return;
        }
      } catch {
        // user cancelled or blocked
      }
    }

    if (savedReceivers.length > 0) {
      setShowSavedList((v) => !v);
    } else {
      showToast('Phone Contact Picker works on HTTPS mobile Chrome', 'info');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (btnState !== 'idle') return;

    // 1. Always close keyboard first if user pressed Enter/Save while typing
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    const nextErrors = {};
    if (name.trim().length < 2) nextErrors.name = 'Enter receiver full name';
    if (cleanPhone.length !== 10) nextErrors.phone = 'Enter valid 10-digit mobile number';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      name: name.trim(),
      phone: cleanPhone,
      payer,
      saveForLater,
    };

    // 2. Smooth pending button animation after keyboard closes -> saved check -> next screen
    setBtnState('saving');
    setTimeout(() => {
      saveReceiver(payload);
      setBtnState('saved');
      showToast(`Receiver saved: ${payload.name}`);
      setTimeout(() => {
        onSaveAndContinue?.(payload);
      }, 420);
    }, 620);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#110e0c]/55 backdrop-blur-[2px]"
      />

      {/* Sheet */}
      <div className="animate-sheet-up relative w-full max-w-md overflow-hidden rounded-t-[2rem] bg-white shadow-[0_-20px_60px_rgba(15,23,42,0.22)] sm:animate-pop-in sm:rounded-3xl">
        {/* Grab handle */}
        <div className="flex justify-center pt-2.5 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-slate-200" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between px-5 pt-4 pb-3">
          <div>
            <h2 className="text-[1.25rem] font-extrabold tracking-tight text-slate-950">
              Receiver Details
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              Delivery OTP will be sent to this number
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close receiver details"
            className="tap-scale flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 shadow-xs hover:bg-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="max-h-[78dvh] space-y-4 overflow-y-auto px-5 pt-1 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
        >
          {/* Choose from Phone Contacts Button */}
          <div>
            <button
              type="button"
              onClick={handlePickContact}
              className="tap-scale flex w-full items-center justify-center gap-2 rounded-2xl border border-orange-200 bg-[#fff7f2] py-3 text-[13.5px] font-extrabold text-[#ea4508] shadow-[0_6px_18px_rgba(255,86,19,0.1)] transition-colors hover:bg-orange-50"
            >
              <Contact className="h-4 w-4" />
              <span>Choose from Phone Contacts</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {/* Quick Saved Receivers pills if user has saved contacts */}
            {(showSavedList || savedReceivers.length > 0) && savedReceivers.length > 0 && (
              <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-0.5">
                {savedReceivers.map((rec) => (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => {
                      setName(rec.name);
                      setPhone(rec.phone);
                      setPayer(rec.payer || 'sender');
                      setErrors({});
                    }}
                    className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-700 hover:border-orange-300 hover:bg-orange-50"
                  >
                    {rec.name} · {rec.phone.slice(-4)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Receiver's Full Name */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-800">
              Receiver&apos;s Full Name <span className="text-[#FF5613]">*</span>
            </label>
            <div
              className={`flex items-center gap-2.5 rounded-2xl border bg-white px-3.5 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all focus-within:ring-4 ${
                errors.name
                  ? 'border-rose-400 focus-within:ring-rose-500/10'
                  : 'border-slate-200 focus-within:border-[#FF5613] focus-within:ring-orange-500/10'
              }`}
            >
              <User className="h-4.5 w-4.5 shrink-0 text-slate-500" />
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                }}
                placeholder="Rahul Sharma"
                autoComplete="name"
                className="w-full bg-transparent text-sm font-bold text-slate-900 placeholder:font-medium placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            {errors.name && (
              <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors.name}</p>
            )}
          </div>

          {/* Receiver's Mobile Number */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-800">
              Receiver&apos;s Mobile Number <span className="text-[#FF5613]">*</span>
            </label>
            <div
              className={`flex items-center gap-2.5 rounded-2xl border bg-white px-3.5 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all focus-within:ring-4 ${
                errors.phone
                  ? 'border-rose-400 focus-within:ring-rose-500/10'
                  : 'border-slate-200 focus-within:border-[#FF5613] focus-within:ring-orange-500/10'
              }`}
            >
              <span className="text-lg leading-none" role="img" aria-label="India">
                🇮🇳
              </span>
              <span className="border-r border-slate-200 pr-2.5 text-sm font-bold text-slate-500">
                +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                enterKeyHint="done"
                maxLength={10}
                value={cleanPhone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                  if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                }}
                placeholder="98112 34567"
                className="w-full bg-transparent text-sm font-extrabold tracking-wide text-slate-900 placeholder:font-medium placeholder:tracking-normal placeholder:text-slate-400 focus:outline-none"
              />
              {isPhoneValid && (
                <BadgeCheck className="h-5 w-5 shrink-0 fill-emerald-500 text-white" />
              )}
            </div>
            {errors.phone ? (
              <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors.phone}</p>
            ) : (
              <p className="mt-1 text-[11px] font-medium text-slate-400">
                OTP &amp; live tracking via SMS/WhatsApp
              </p>
            )}
          </div>

          {/* Who will pay? */}
          <div>
            <label className="mb-2 block text-xs font-bold text-slate-800">
              Who will pay?
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPayer('sender')}
                className={`tap-scale inline-flex items-center justify-center gap-1.5 rounded-full border py-2.5 text-[11.5px] font-extrabold transition-all ${
                  payer === 'sender'
                    ? 'border-[#FF5613] bg-[#fff7f2] text-[#ea4508] shadow-[0_4px_12px_rgba(255,86,19,0.12)]'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                {payer === 'sender' && <Check className="h-3.5 w-3.5 stroke-[2.8]" />}
                <span>Sender Pays (Online)</span>
              </button>
              <button
                type="button"
                onClick={() => setPayer('receiver')}
                className={`tap-scale inline-flex items-center justify-center gap-1.5 rounded-full border py-2.5 text-[11.5px] font-extrabold transition-all ${
                  payer === 'receiver'
                    ? 'border-[#FF5613] bg-[#fff7f2] text-[#ea4508] shadow-[0_4px_12px_rgba(255,86,19,0.12)]'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                {payer === 'receiver' && <Check className="h-3.5 w-3.5 stroke-[2.8]" />}
                <span>Receiver Pays (COD)</span>
              </button>
            </div>
          </div>

          {/* Save Checkbox */}
          <label className="flex cursor-pointer items-center gap-2.5 text-xs font-bold text-slate-700 select-none">
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                saveForLater
                  ? 'border-[#FF5613] bg-[#FF5613] text-white shadow-sm shadow-orange-500/30'
                  : 'border-slate-300 bg-white'
              }`}
            >
              {saveForLater && <Check className="h-3.5 w-3.5 stroke-[3]" />}
            </span>
            <input
              type="checkbox"
              checked={saveForLater}
              onChange={(e) => setSaveForLater(e.target.checked)}
              className="sr-only"
            />
            <span>Save this receiver for future deliveries</span>
          </label>

          {/* Save & Continue CTA with smooth pending spinner -> saved checkmark morph */}
          <div className="flex justify-center pt-1">
            <button
              type="submit"
              disabled={btnState !== 'idle'}
              className={`tap-scale flex h-[54px] items-center justify-center gap-2 font-extrabold text-white transition-all duration-300 ${
                btnState === 'saving'
                  ? 'w-56 rounded-full bg-[#110e0c] shadow-lg'
                  : btnState === 'saved'
                  ? 'w-full rounded-full bg-emerald-600 shadow-[0_12px_28px_rgba(5,150,105,0.34)]'
                  : 'w-full rounded-2xl bg-gradient-to-r from-[#FF5613] to-[#ff6b2b] shadow-[0_14px_30px_rgba(255,86,19,0.36)] hover:brightness-105'
              }`}
            >
              {btnState === 'saving' ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin text-[#FF5613]" />
                  <span className="text-sm">Saving details...</span>
                </>
              ) : btnState === 'saved' ? (
                <span className="animate-verify-pop inline-flex items-center gap-2 text-[15px]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-600">
                    <Check className="h-4 w-4 stroke-[3.2]" />
                  </span>
                  Saved! Continuing...
                </span>
              ) : (
                <>
                  <span className="text-[15px]">Save &amp; Continue</span>
                  <ArrowRight className="h-4.5 w-4.5 stroke-[2.6]" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
