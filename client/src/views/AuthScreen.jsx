import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Loader2,
  Mail,
  User,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const COPY = {
  en: {
    heroTitle1: 'Quick & Secure',
    heroTitle2: 'Login',
    heroSub: 'Verify your details to start riding & sending',
    mobileLabel: 'MOBILE NUMBER',
    nameLabel: 'FULL NAME',
    namePlaceholder: 'Enter your full name',
    emailLabel: 'GMAIL / EMAIL',
    emailPlaceholder: 'you@gmail.com',
    phonePlaceholder: '98765 43210',
    sendOtp: 'Send OTP',
    sending: 'Sending OTP...',
    enterOtp: 'Enter 4-Digit OTP',
    autoReading: 'Auto-reading SMS...',
    verifiedBadge: 'Verified',
    editDetails: 'Edit Details',
    resendOtp: 'Resend OTP',
    verifyBtn: 'Verify & Continue',
    verifying: 'Verifying...',
    verified: 'Verified & Saved!',
    termsPrefix: 'By continuing, you agree to RideBasket',
    termsLink: 'Terms & Privacy Policy',
    errName: 'Please enter your full name',
    errEmail: 'Enter a valid Gmail / email address',
    errPhone: 'Enter a valid 10-digit mobile number',
    errOtpLen: 'Enter all 4 digits of your OTP',
    errOtp: 'Incorrect OTP. Tap the SMS badge to auto-fill.',
  },
  hi: {
    heroTitle1: 'तेज़ और सुरक्षित',
    heroTitle2: 'लॉगिन',
    heroSub: 'शुरू करने के लिए अपनी जानकारी वेरिफ़ाई करें',
    mobileLabel: 'मोबाइल नंबर',
    nameLabel: 'पूरा नाम',
    namePlaceholder: 'अपना पूरा नाम लिखें',
    emailLabel: 'ईमेल / GMAIL',
    emailPlaceholder: 'you@gmail.com',
    phonePlaceholder: '98765 43210',
    sendOtp: 'OTP भेजें',
    sending: 'OTP भेजा जा रहा है...',
    enterOtp: '4-अंकों का OTP डालें',
    autoReading: 'SMS ऑटो-रीड हो रहा है...',
    verifiedBadge: 'वेरिफ़ाइड',
    editDetails: 'जानकारी बदलें',
    resendOtp: 'OTP दोबारा भेजें',
    verifyBtn: 'वेरिफ़ाई और आगे बढ़ें',
    verifying: 'वेरिफ़ाई हो रहा है...',
    verified: 'वेरिफ़ाई और सेव हो गया!',
    termsPrefix: 'आगे बढ़कर आप RideBasket की',
    termsLink: 'शर्तों और प्राइवेसी पॉलिसी से सहमत हैं',
    errName: 'कृपया अपना पूरा नाम लिखें',
    errEmail: 'सही ईमेल / Gmail पता लिखें',
    errPhone: 'सही 10-अंकों का मोबाइल नंबर लिखें',
    errOtpLen: 'कृपया सभी 4 अंक दर्ज करें',
    errOtp: 'गलत OTP है। ऑटो-फिल के लिए SMS टैग दबाएं।',
  },
};

export default function AuthScreen({
  lang = 'en',
  onBack,
  onComplete,
  step: controlledStep,
  onStepChange,
}) {
  const { profile, setProfile, showToast } = useApp();
  const isHindi = lang === 'hi';
  const t = COPY[lang] || COPY.en;

  // 'details' | 'otp' (supports controlled step so phone hardware Back button steps OTP -> details cleanly!)
  const [localStep, setLocalStep] = useState('details');
  const step = controlledStep || localStep;
  const setStep = (next) => {
    setLocalStep(next);
    onStepChange?.(next);
  };
  // 'idle' | 'loading' | 'success'
  const [btnState, setBtnState] = useState('idle');

  const [name, setName] = useState(
    profile?.name && profile.name !== 'Deepak Kumar' ? profile.name : ''
  );
  const [email, setEmail] = useState(
    profile?.email && profile.email !== 'deepak@ridebasket.app' ? profile.email : ''
  );
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({});

  // OTP state
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [shakeOtp, setShakeOtp] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const timersRef = useRef([]);

  const addTimer = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  // Resend countdown
  useEffect(() => {
    if (resendTimer <= 0) return undefined;
    const interval = setInterval(() => {
      setResendTimer((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [resendTimer]);

  // Smoothly scroll focused input into view cleanly when keyboard opens
  const handleInputFocus = (e) => {
    const el = e.target;
    addTimer(() => {
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 220);
  };

  const issueNewOtp = () => {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    setGeneratedOtp(code);
    setOtpDigits(['', '', '', '']);
    setOtpError('');
    setIsOtpVerified(false);
    setResendTimer(29);
    addTimer(() => otpRefs[0].current?.focus(), 200);
  };

  const handleAutoFill = () => {
    if (!generatedOtp) return;
    setOtpDigits(generatedOtp.split(''));
    setOtpError('');
    otpRefs[3].current?.focus();
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (btnState !== 'idle') return;

    const cleanPhone = phone.replace(/\D/g, '');
    const nextErrors = {};
    if (name.trim().length < 2) nextErrors.name = t.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = t.errEmail;
    if (cleanPhone.length !== 10) nextErrors.phone = t.errPhone;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setBtnState('loading');
    addTimer(() => {
      setBtnState('idle');
      setStep('otp');
      issueNewOtp();
    }, 700);
  };

  const handleOtpChange = (idx, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    setOtpError('');
    setOtpDigits((prev) => {
      const next = [...prev];
      next[idx] = digit;
      return next;
    });
    if (digit && idx < 3) {
      otpRefs[idx + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      otpRefs[idx - 1].current?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', ''];
    pasted.split('').forEach((d, i) => {
      next[i] = d;
    });
    setOtpDigits(next);
    setOtpError('');
    otpRefs[Math.min(pasted.length, 3)].current?.focus();
  };

  const handleVerify = (e) => {
    e.preventDefault();
    if (btnState !== 'idle') return;

    const entered = otpDigits.join('');
    if (entered.length < 4) {
      setOtpError(t.errOtpLen);
      setShakeOtp(true);
      addTimer(() => setShakeOtp(false), 400);
      return;
    }

    setBtnState('loading');
    addTimer(() => {
      // Demo mode: accept ANY 4-digit OTP entered by the user!
      const cleanPhone = phone.replace(/\D/g, '');
      const formattedPhone = `+91 ${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`;
      setProfile({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: formattedPhone,
      });

      setIsOtpVerified(true);
      setBtnState('success');
      showToast(
        isHindi ? `स्वागत है, ${name.trim()}!` : `Welcome, ${name.trim()}!`
      );

      addTimer(() => {
        onComplete?.();
      }, 950);
    }, 800);
  };

  const formatPhone = () => {
    const clean = phone.replace(/\D/g, '');
    if (clean.length === 10) return `${clean.slice(0, 5)} ${clean.slice(5)}`;
    return clean;
  };

  const formatTimer = (sec) => `00:${String(sec).padStart(2, '0')}s`;

  const handleBack = () => {
    if (step === 'otp') {
      setStep('details');
      setBtnState('idle');
      setIsOtpVerified(false);
    } else {
      onBack?.();
    }
  };

  return (
    <div
      style={
        isHindi
          ? { fontFamily: '"Noto Sans Devanagari", "Plus Jakarta Sans", sans-serif' }
          : undefined
      }
      className="min-h-dvh w-full bg-[#110e0c] lg:flex lg:items-center lg:justify-center lg:bg-[#f6f5f3] lg:p-6"
    >
      {/* Mobile full-screen edge-to-edge / Desktop framed app card */}
      <div className="flex min-h-dvh w-full flex-col overflow-x-hidden bg-white lg:min-h-[640px] lg:max-w-[960px] lg:grid lg:grid-cols-12 lg:overflow-hidden lg:rounded-[2.25rem] lg:shadow-[0_28px_80px_rgba(15,23,42,0.16)]">
        {/* ================= DARK HERO HEADER (Top on Mobile, Left Split on Desktop) ================= */}
        <div className="relative overflow-hidden bg-[#110e0c] px-5 pt-[max(0.9rem,env(safe-area-inset-top))] pb-12 text-white lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:p-8">
          {/* Subtle ambient orange glow behind artwork */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-64 w-64 rounded-full bg-[#FF5613]/15 blur-3xl lg:h-72 lg:w-72"
          />

          {/* Full-bleed seamless dark hero artwork on Mobile (sits behind left copy with clean dark left fade!) */}
          <img
            src="/auth-hero.jpg"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute right-[-6%] bottom-[-6%] h-[88%] w-[88%] object-contain object-right-bottom mix-blend-lighten select-none lg:hidden"
          />

          {/* Top Bar: Back Arrow + Real White-R PNG Logo */}
          <div className="relative z-10 flex items-center justify-between">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="tap-scale flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <img
              src="/mainlogo.png"
              alt="RideBasket"
              className="h-12 w-auto object-contain select-none lg:h-14"
              draggable={false}
            />
          </div>

          {/* Hero Copy + Desktop Artwork */}
          <div className="relative z-10 mt-7 flex flex-col items-start gap-2 pb-6 lg:mt-6 lg:gap-5 lg:pb-0">
            <div className="max-w-[62%] lg:max-w-full">
              <h1 className="text-[1.65rem] font-extrabold leading-[1.12] tracking-tight text-white lg:text-[2.1rem]">
                {t.heroTitle1}
                <br />
                {t.heroTitle2}
              </h1>
              <p className="mt-2 max-w-[180px] text-xs font-medium leading-relaxed text-white/65 lg:max-w-xs lg:text-sm">
                {t.heroSub}
              </p>
            </div>

            {/* Desktop 3D Dark Scooter + Shield Graphic */}
            <div className="hidden w-full lg:flex lg:justify-center">
              <img
                src="/auth-hero.jpg"
                alt="Secure RideBasket login"
                className="h-64 w-full object-contain object-center mix-blend-lighten select-none"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* ================= CURVED WHITE FORM SHEET ================= */}
        <div className="relative z-20 -mt-6 flex flex-1 flex-col justify-between overflow-y-auto rounded-t-[2rem] bg-white px-5 pt-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-12px_36px_rgba(0,0,0,0.2)] lg:col-span-7 lg:mt-0 lg:justify-center lg:rounded-none lg:px-12 lg:py-10 lg:shadow-none">
          {step === 'details' ? (
            <form onSubmit={handleSendOtp} noValidate className="flex flex-1 flex-col justify-between gap-5 lg:flex-initial">
              <div className="space-y-4">
                {/* Mobile Number Input Card (🇮🇳 +91) */}
                <div>
                  <label className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.08em] text-slate-500">
                    {t.mobileLabel}
                  </label>
                  <div
                    className={`flex items-center gap-2.5 rounded-2xl border bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all focus-within:ring-4 ${
                      errors.phone
                        ? 'border-rose-400 focus-within:border-rose-500 focus-within:ring-rose-500/10'
                        : 'border-slate-200 focus-within:border-[#FF5613] focus-within:ring-orange-500/10'
                    }`}
                  >
                    <span className="text-lg leading-none" role="img" aria-label="India">
                      🇮🇳
                    </span>
                    <span className="text-[15px] font-bold text-slate-500">+91</span>
                    <input
                      ref={phoneRef}
                      type="tel"
                      inputMode="numeric"
                      enterKeyHint="next"
                      autoComplete="tel-national"
                      maxLength={10}
                      value={phone}
                      onFocus={handleInputFocus}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                        if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                      }}
                      placeholder={t.phonePlaceholder}
                      className="w-full bg-transparent text-[16px] font-extrabold tracking-wide text-slate-900 placeholder:font-semibold placeholder:tracking-normal placeholder:text-slate-300 focus:outline-none"
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors.phone}</p>
                  )}
                </div>

                {/* Full Name */}
                <div>
                  <label className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.08em] text-slate-500">
                    {t.nameLabel}
                  </label>
                  <div
                    className={`flex items-center gap-3 rounded-2xl border bg-slate-50/70 px-4 py-3.5 transition-all focus-within:bg-white focus-within:ring-4 ${
                      errors.name
                        ? 'border-rose-400 focus-within:border-rose-500 focus-within:ring-rose-500/10'
                        : 'border-slate-200 focus-within:border-[#FF5613] focus-within:ring-orange-500/10'
                    }`}
                  >
                    <User className="h-4.5 w-4.5 shrink-0 text-slate-400" />
                    <input
                      type="text"
                      enterKeyHint="next"
                      autoComplete="name"
                      value={name}
                      onFocus={handleInputFocus}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          emailRef.current?.focus();
                        }
                      }}
                      placeholder={t.namePlaceholder}
                      className="w-full bg-transparent text-[15px] font-bold text-slate-900 placeholder:font-medium placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors.name}</p>
                  )}
                </div>

                {/* Gmail / Email */}
                <div>
                  <label className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.08em] text-slate-500">
                    {t.emailLabel}
                  </label>
                  <div
                    className={`flex items-center gap-3 rounded-2xl border bg-slate-50/70 px-4 py-3.5 transition-all focus-within:bg-white focus-within:ring-4 ${
                      errors.email
                        ? 'border-rose-400 focus-within:border-rose-500 focus-within:ring-rose-500/10'
                        : 'border-slate-200 focus-within:border-[#FF5613] focus-within:ring-orange-500/10'
                    }`}
                  >
                    <Mail className="h-4.5 w-4.5 shrink-0 text-slate-400" />
                    <input
                      ref={emailRef}
                      type="email"
                      inputMode="email"
                      enterKeyHint="done"
                      autoComplete="email"
                      value={email}
                      onFocus={handleInputFocus}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder={t.emailPlaceholder}
                      className="w-full bg-transparent text-[15px] font-bold text-slate-900 placeholder:font-medium placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Bottom CTA & Legal (stays cleanly at bottom, never overlaps inputs!) */}
              <div className="space-y-3 pt-4">
                <div className="flex justify-center">
                  <button
                    type="submit"
                    disabled={btnState !== 'idle'}
                    className={`tap-scale flex h-[54px] items-center justify-center gap-2 font-extrabold text-white transition-all duration-300 ${
                      btnState === 'loading'
                        ? 'w-56 rounded-full bg-[#111318] shadow-lg'
                        : 'w-full rounded-2xl bg-gradient-to-r from-[#FF5613] to-[#ff6a2b] shadow-[0_12px_28px_rgba(255,86,19,0.34)] hover:brightness-105'
                    }`}
                  >
                    {btnState === 'loading' ? (
                      <>
                        <Loader2 className="h-4.5 w-4.5 animate-spin text-[#FF5613]" />
                        <span className="text-sm">{t.sending}</span>
                      </>
                    ) : (
                      <>
                        <span className="text-[15px]">{t.sendOtp}</span>
                        <ArrowRight className="h-4.5 w-4.5 stroke-[2.6]" />
                      </>
                    )}
                  </button>
                </div>

                <p className="text-center text-[11px] font-medium text-slate-400">
                  {t.termsPrefix}{' '}
                  <span className="font-bold text-slate-700">{t.termsLink}</span>
                </p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="flex flex-1 flex-col justify-between gap-5 lg:flex-initial animate-slide-text-in">
              <div className="space-y-5">
                {/* Verified Mobile Number Card (Matches Mockup Exactly!) */}
                <div>
                  <span className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.08em] text-slate-500">
                    {t.mobileLabel}
                  </span>
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-[0_2px_12px_rgba(15,23,42,0.05)]">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="text-lg leading-none" role="img" aria-label="India">
                        🇮🇳
                      </span>
                      <span className="text-sm font-bold text-slate-500">+91</span>
                      <span className="truncate text-[16px] font-extrabold tracking-wide text-slate-900">
                        {formatPhone()}
                      </span>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        isOtpVerified
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-orange-50 text-[#FF5613]'
                      }`}
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                      {isOtpVerified ? t.verifiedBadge : name.trim().split(' ')[0]}
                    </span>
                  </div>
                </div>

                {/* OTP Label + Auto-reading SMS Pill */}
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[14px] font-extrabold text-slate-900">
                      {t.enterOtp}
                    </span>
                    <button
                      type="button"
                      onClick={handleAutoFill}
                      title="Tap to fill demo OTP"
                      className="tap-scale inline-flex items-center gap-1 rounded-full bg-[#fff1e9] px-3 py-1 text-[11px] font-extrabold text-[#ea4508] ring-1 ring-orange-200/70 transition-colors hover:bg-orange-100"
                    >
                      <Zap className="h-3 w-3 fill-[#FF5613] text-[#FF5613]" />
                      <span>
                        {t.autoReading} <span className="font-mono tracking-wider">{generatedOtp}</span>
                      </span>
                    </button>
                  </div>

                  {/* 4 Peach Rounded OTP Boxes */}
                  <div className={shakeOtp ? 'animate-shake-soft' : ''}>
                    <div
                      className="grid grid-cols-4 gap-3"
                      onPaste={handleOtpPaste}
                    >
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={otpRefs[idx]}
                          type="tel"
                          inputMode="numeric"
                          autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                          enterKeyHint={idx === 3 ? 'done' : 'next'}
                          maxLength={1}
                          value={digit}
                          onFocus={handleInputFocus}
                          onChange={(e) => handleOtpChange(idx, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                          aria-label={`OTP digit ${idx + 1}`}
                          className={`h-16 w-full rounded-2xl border-2 text-center text-2xl font-extrabold text-slate-900 transition-all focus:outline-none ${
                            otpError
                              ? 'border-rose-400 bg-rose-50/50'
                              : digit
                              ? 'border-orange-200 bg-[#fff3ec] focus:border-[#FF5613] focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,86,19,0.14)]'
                              : 'border-slate-200 bg-slate-50 focus:border-[#FF5613] focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,86,19,0.14)]'
                          }`}
                        />
                      ))}
                    </div>
                    {otpError && (
                      <p className="mt-2 text-xs font-bold text-rose-600">{otpError}</p>
                    )}
                  </div>

                  {/* Timer Pill + Edit Details */}
                  <div className="mt-4 flex items-center justify-between">
                    {resendTimer > 0 ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-xs">
                        <Clock className="h-3.5 w-3.5 text-slate-500" />
                        {formatTimer(resendTimer)}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={issueNewOtp}
                        className="tap-scale rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-xs font-extrabold text-[#FF5613] hover:bg-orange-100"
                      >
                        {t.resendOtp}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setStep('details');
                        setBtnState('idle');
                        setIsOtpVerified(false);
                      }}
                      className="text-xs font-extrabold text-[#FF5613] hover:underline"
                    >
                      {t.editDetails}
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Verify & Continue CTA & Legal (stays cleanly below OTP boxes, never overlaps!) */}
              <div className="space-y-3 pt-4">
                <div className="flex justify-center">
                  <button
                    type="submit"
                    disabled={btnState !== 'idle'}
                    className={`tap-scale flex h-[54px] items-center justify-center gap-2 font-extrabold text-white transition-all duration-300 ${
                      btnState === 'loading'
                        ? 'w-56 rounded-full bg-[#111318] shadow-lg'
                        : btnState === 'success'
                        ? 'w-full rounded-full bg-emerald-600 shadow-[0_12px_28px_rgba(5,150,105,0.34)]'
                        : 'w-full rounded-2xl bg-gradient-to-r from-[#FF5613] to-[#ff6a2b] shadow-[0_12px_28px_rgba(255,86,19,0.34)] hover:brightness-105'
                    }`}
                  >
                    {btnState === 'loading' ? (
                      <>
                        <Loader2 className="h-4.5 w-4.5 animate-spin text-[#FF5613]" />
                        <span className="text-sm">{t.verifying}</span>
                      </>
                    ) : btnState === 'success' ? (
                      <span className="animate-verify-pop inline-flex items-center gap-2 text-[15px]">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-600">
                          <Check className="h-4 w-4 stroke-[3.2]" />
                        </span>
                        {t.verified}
                      </span>
                    ) : (
                      <>
                        <span className="text-[15px]">{t.verifyBtn}</span>
                        <ArrowRight className="h-4.5 w-4.5 stroke-[2.6]" />
                      </>
                    )}
                  </button>
                </div>

                <p className="text-center text-[11px] font-medium text-slate-400">
                  {t.termsPrefix}{' '}
                  <span className="font-bold text-slate-700">{t.termsLink}</span>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
