import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Loader2,
  Mail,
  ShieldCheck,
  User,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

// Exact pixel-sampled vertical studio gradients so each photo melts 100% invisibly into the full screen!
const VISUAL_SLIDES = [
  {
    id: 'v1',
    image: '/promo-ev-boxes.jpg',
    topHex: '#E34E16',
    botHex: '#F96E2B',
    pillEn: 'EV Scooter · Up to 20 kg',
    pillHi: 'ईवी स्कूटर · 20 kg तक',
  },
  {
    id: 'v2',
    image: '/promo-bike-boxes.jpg',
    topHex: '#D24A18',
    botHex: '#F47832',
    pillEn: 'Bike Courier · 4 Min ETA',
    pillHi: 'बाइक कूरियर · 4 मिनट में पिकअप',
  },
  {
    id: 'v3',
    image: '/promo-auto-cargo.jpg',
    topHex: '#EA5118',
    botHex: '#F56A29',
    pillEn: '3-Wheeler Cargo · 500 kg',
    pillHi: '3-व्हीलर कार्गो · 500 kg तक',
  },
  {
    id: 'v4',
    image: '/promo-truck-cargo.jpg',
    topHex: '#DF4C18',
    botHex: '#F36C2A',
    pillEn: 'Mini-Truck · Up to 1,000 kg',
    pillHi: 'मिनी-ट्रक · 1,000 kg तक',
  },
];

const COPY = {
  en: {
    skip: 'Skip',
    formHeading: 'Sign in or create account',
    formSub: 'Enter your details to start sending parcels & booking trucks',
    mobileLabel: 'MOBILE NUMBER',
    nameLabel: 'FULL NAME',
    namePlaceholder: 'Enter your full name',
    emailLabel: 'GMAIL / EMAIL',
    emailPlaceholder: 'you@gmail.com',
    phonePlaceholder: '98765 43210',
    sendOtp: 'Send OTP',
    sending: 'Sending OTP...',
    otpTitle: 'Enter 4-Digit OTP',
    otpSentTo: 'Verification code sent to',
    edit: 'Edit',
    autoFill: 'Auto-fill demo OTP',
    verifyBtn: 'Verify & Continue',
    verifying: 'Verifying...',
    verified: 'Verified! Opening RideBasket...',
    orSkip: 'Skip for now & explore website',
    termsPrefix: 'By continuing, you agree to',
    termsLink: 'Terms & Privacy Policy',
    errName: 'Please enter your full name',
    errEmail: 'Enter a valid Gmail / email address',
    errPhone: 'Enter a valid 10-digit mobile number',
    errOtp: 'Please enter all 4 digits',
  },
  hi: {
    skip: 'स्किप करें',
    formHeading: 'लॉगिन या नया अकाउंट बनाएं',
    formSub: 'पार्सल भेजने या ट्रक बुक करने के लिए अपनी जानकारी भरें',
    mobileLabel: 'मोबाइल नंबर',
    nameLabel: 'पूरा नाम',
    namePlaceholder: 'अपना पूरा नाम लिखें',
    emailLabel: 'ईमेल / GMAIL',
    emailPlaceholder: 'you@gmail.com',
    phonePlaceholder: '98765 43210',
    sendOtp: 'OTP भेजें',
    sending: 'OTP भेजा जा रहा है...',
    otpTitle: '4-अंकों का OTP डालें',
    otpSentTo: 'OTP इस नंबर पर भेजा गया',
    edit: 'बदलें',
    autoFill: 'डेमो OTP भरें',
    verifyBtn: 'वेरिफ़ाई और आगे बढ़ें',
    verifying: 'वेरिफ़ाई हो रहा है...',
    verified: 'वेरिफ़ाई हो गया! खुल रहा है...',
    orSkip: 'अभी स्किप करें और वेबसाइट देखें',
    termsPrefix: 'आगे बढ़कर आप सहमत हैं',
    termsLink: 'शर्तों और प्राइवेसी पॉलिसी से',
    errName: 'कृपया अपना पूरा नाम लिखें',
    errEmail: 'सही ईमेल / Gmail पता लिखें',
    errPhone: 'सही 10-अंकों का मोबाइल नंबर लिखें',
    errOtp: 'कृपया सभी 4 अंक दर्ज करें',
  },
};

export default function DesktopLoginGate({ lang = 'en', onChangeLang, onComplete, onSkip }) {
  const { profile, setProfile, showToast } = useApp();
  const isHindi = lang === 'hi';
  const t = COPY[lang] || COPY.en;

  const [visualIdx, setVisualIdx] = useState(0);
  const [step, setStep] = useState('details'); // 'details' | 'otp'
  const [btnState, setBtnState] = useState('idle'); // 'idle' | 'loading' | 'success'
  const [name, setName] = useState(
    profile?.name && profile.name !== 'Deepak Kumar' ? profile.name : ''
  );
  const [email, setEmail] = useState(
    profile?.email &&
      profile.email !== 'deepak@ridebasket.app' &&
      profile.email !== 'deepak@gmail.com'
      ? profile.email
      : ''
  );
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [demoOtp, setDemoOtp] = useState('4829');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const timersRef = useRef([]);

  const addTimer = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  // Auto-rotate vehicles smoothly every 4 seconds
  useEffect(() => {
    const id = setInterval(() => {
      setVisualIdx((prev) => (prev + 1) % VISUAL_SLIDES.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const currentSlide = VISUAL_SLIDES[visualIdx];

  const handleSendOtp = (e) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setError(t.errPhone);
      return;
    }
    if (!name.trim()) {
      setError(t.errName);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.errEmail);
      return;
    }
    setError('');
    setBtnState('loading');

    const code = String(Math.floor(1000 + Math.random() * 9000));
    setDemoOtp(code);

    addTimer(() => {
      setBtnState('idle');
      setOtpDigits(['', '', '', '']);
      setStep('otp');
      showToast(`Demo OTP: ${code} (any 4 digits work)`, 'info');
      addTimer(() => otpRefs[0].current?.focus(), 120);
    }, 650);
  };

  const handleOtpChange = (idx, val) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[idx] = digit;
    setOtpDigits(next);
    setError('');
    if (digit && idx < 3) {
      otpRefs[idx + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      otpRefs[idx - 1].current?.focus();
    }
  };

  const handleAutoFill = () => {
    setOtpDigits(demoOtp.split(''));
    setError('');
    otpRefs[3].current?.focus();
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const entered = otpDigits.join('');
    if (entered.length !== 4) {
      setError(t.errOtp);
      return;
    }
    setError('');
    setBtnState('loading');

    addTimer(() => {
      const formattedPhone = `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
      setProfile({
        ...(profile || {}),
        name: name.trim(),
        email: email.trim(),
        phone: formattedPhone,
      });
      setBtnState('success');
      showToast(`Welcome, ${name.trim()}!`, 'success');
      addTimer(() => {
        onComplete?.();
      }, 650);
    }, 600);
  };

  return (
    <div
      style={{
        background: `linear-gradient(180deg, ${currentSlide.topHex} 0%, ${currentSlide.botHex} 100%)`,
        ...(isHindi
          ? { fontFamily: '"Noto Sans Devanagari", "Plus Jakarta Sans", sans-serif' }
          : {}),
      }}
      className="relative hidden min-h-dvh w-full flex-col justify-between overflow-hidden lg:flex"
    >
      {/* ================= LEFT-HALF SEAMLESS FEATHERED VEHICLE SHOWCASE (Zero Borders · Exact Studio Color Match!) ================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[62%] overflow-hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, black 72%, transparent 99%), linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskComposite: 'source-in',
          maskImage:
            'linear-gradient(to right, black 72%, transparent 99%), linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
          maskComposite: 'intersect',
        }}
      >
        {VISUAL_SLIDES.map((slide, idx) => {
          const isActive = idx === visualIdx;
          return (
            <img
              key={slide.id}
              src={slide.image}
              alt="RideBasket delivery vehicle"
              loading="eager"
              decoding="sync"
              draggable={false}
              className={`absolute inset-0 h-full w-full select-none object-contain object-left transition-all duration-700 ease-out ${
                isActive ? 'scale-100 opacity-100' : 'scale-[0.97] opacity-0'
              }`}
            />
          );
        })}
      </div>

      {/* ================= CLEAN TOP BAR ================= */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-10 py-8 xl:px-14">
        <div className="flex items-center gap-3">
          <img
            src="/mainlogo.png"
            alt="RideBasket logo"
            className="h-9 w-auto object-contain select-none"
            draggable={false}
          />
          <span className="text-xl font-extrabold tracking-tight text-white">
            RideBasket.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Choose language"
            className="inline-flex items-center gap-0.5 rounded-full bg-white p-1 shadow-[0_8px_22px_rgba(120,30,0,0.16)]"
          >
            <button
              type="button"
              onClick={() => onChangeLang?.('en')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                lang === 'en' ? 'bg-[#110e0c] text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang?.('hi')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                lang === 'hi' ? 'bg-[#FF5613] text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={onSkip}
            className="tap-scale inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#110e0c] shadow-[0_8px_22px_rgba(120,30,0,0.16)] transition-colors hover:bg-[#110e0c] hover:text-white"
          >
            <span>{t.skip}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* ================= CARDLESS OPEN LOGIN FORM ON RIGHT (ZERO WHITE BOX · ZERO BLACK BG!) ================= */}
      <main className="relative z-20 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-12 items-center px-10 py-6 xl:px-14">
        {/* Left empty column so vehicle stays completely unobstructed */}
        <div className="col-span-7" />

        {/* Right open cardless form directly on the seamless studio canvas */}
        <div className="col-span-5 flex justify-end">
          <div className="w-full max-w-[410px]">
            {step === 'details' ? (
              <form onSubmit={handleSendOtp} noValidate className="space-y-5">
                <div className="space-y-1.5">
                  <div
                    key={`pill-${lang}-${visualIdx}`}
                    className="animate-slide-text-in inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-white/90"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{isHindi ? currentSlide.pillHi : currentSlide.pillEn}</span>
                  </div>
                  <h1 className="text-[2rem] font-extrabold leading-tight tracking-tight text-white">
                    {t.formHeading}
                  </h1>
                  <p className="text-sm font-medium text-white/85">{t.formSub}</p>
                </div>

                <div className="space-y-3.5 pt-1">
                  {/* Mobile Number */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-white/90">
                      {t.mobileLabel}
                    </label>
                    <div className="flex h-13 items-center overflow-hidden rounded-2xl bg-white shadow-[0_10px_28px_rgba(120,30,0,0.16)] transition-all focus-within:ring-3 focus-within:ring-white/40">
                      <span className="flex h-full items-center gap-1.5 border-r border-slate-100 pl-4 pr-3 text-sm font-extrabold text-slate-900">
                        <span className="text-[11px] font-bold text-slate-400">IN</span>
                        <span>+91</span>
                      </span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                          setError('');
                        }}
                        placeholder={t.phonePlaceholder}
                        className="h-full w-full bg-transparent px-3.5 text-[15px] font-semibold tracking-wide text-slate-900 placeholder:text-slate-400 outline-none"
                      />
                    </div>
                  </div>

                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-white/90">
                      {t.nameLabel}
                    </label>
                    <div className="flex h-13 items-center gap-3 rounded-2xl bg-white px-4 shadow-[0_10px_28px_rgba(120,30,0,0.16)] transition-all focus-within:ring-3 focus-within:ring-white/40">
                      <User className="h-4.5 w-4.5 shrink-0 text-slate-400" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setError('');
                        }}
                        placeholder={t.namePlaceholder}
                        className="h-full w-full bg-transparent text-[15px] font-semibold text-slate-900 placeholder:text-slate-400 outline-none"
                      />
                    </div>
                  </div>

                  {/* Gmail / Email */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-white/90">
                      {t.emailLabel}
                    </label>
                    <div className="flex h-13 items-center gap-3 rounded-2xl bg-white px-4 shadow-[0_10px_28px_rgba(120,30,0,0.16)] transition-all focus-within:ring-3 focus-within:ring-white/40">
                      <Mail className="h-4.5 w-4.5 shrink-0 text-slate-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError('');
                        }}
                        placeholder={t.emailPlaceholder}
                        className="h-full w-full bg-transparent text-[15px] font-semibold text-slate-900 placeholder:text-slate-400 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {error && (
                  <p className="rounded-xl bg-white/95 px-4 py-2 text-xs font-extrabold text-rose-600 shadow-sm">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={btnState === 'loading'}
                  className="tap-scale flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#110e0c] text-[15px] font-extrabold text-white shadow-[0_16px_36px_rgba(17,14,12,0.32)] transition-all hover:bg-neutral-900 disabled:opacity-80"
                >
                  {btnState === 'loading' ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      <span>{t.sending}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.sendOtp}</span>
                      <ArrowRight className="h-4.5 w-4.5 stroke-[2.6] text-[#FF5613]" />
                    </>
                  )}
                </button>

                <div className="flex flex-col items-center gap-2 pt-1 text-center">
                  <button
                    type="button"
                    onClick={onSkip}
                    className="text-xs font-extrabold text-white underline-offset-4 transition-opacity hover:underline"
                  >
                    {t.orSkip} →
                  </button>
                  <p className="text-[11px] font-medium text-white/75">
                    {t.termsPrefix}{' '}
                    <span className="font-bold text-white">{t.termsLink}</span>
                  </p>
                </div>
              </form>
            ) : (
              <form onSubmit={handleVerify} noValidate className="space-y-5">
                <div className="space-y-1.5">
                  <h1 className="text-[2rem] font-extrabold leading-tight tracking-tight text-white">
                    {t.otpTitle}
                  </h1>
                  <p className="text-sm font-medium text-white/90">
                    {t.otpSentTo}{' '}
                    <strong className="font-extrabold text-white">
                      +91 {phone.slice(0, 5)} {phone.slice(5)}
                    </strong>{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setStep('details');
                        setBtnState('idle');
                        setError('');
                      }}
                      className="font-extrabold text-[#110e0c] underline underline-offset-2"
                    >
                      {t.edit}
                    </button>
                  </p>
                </div>

                {/* Crisp White OTP Boxes */}
                <div className="flex gap-3.5 pt-1">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={otpRefs[idx]}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className={`h-15 w-15 rounded-2xl text-center text-2xl font-extrabold shadow-[0_10px_28px_rgba(120,30,0,0.18)] outline-none transition-all ${
                        btnState === 'success'
                          ? 'bg-emerald-50 text-emerald-700 ring-2 ring-emerald-400'
                          : 'bg-white text-slate-950 focus:ring-3 focus:ring-white/60'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleAutoFill}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-xs font-extrabold text-[#c23306] shadow-sm transition-colors hover:bg-white"
                >
                  <Zap className="h-3.5 w-3.5 text-[#FF5613]" />
                  <span>
                    {t.autoFill} ({demoOtp})
                  </span>
                </button>

                {error && (
                  <p className="rounded-xl bg-white/95 px-4 py-2 text-xs font-extrabold text-rose-600 shadow-sm">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={btnState === 'loading' || btnState === 'success'}
                  className={`tap-scale flex h-13 w-full items-center justify-center gap-2 rounded-2xl text-[15px] font-extrabold text-white shadow-[0_16px_36px_rgba(17,14,12,0.3)] transition-all ${
                    btnState === 'success'
                      ? 'bg-emerald-600'
                      : 'bg-[#110e0c] hover:bg-neutral-900'
                  }`}
                >
                  {btnState === 'loading' ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      <span>{t.verifying}</span>
                    </>
                  ) : btnState === 'success' ? (
                    <>
                      <Check className="h-5 w-5 stroke-[3]" />
                      <span>{t.verified}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.verifyBtn}</span>
                      <ArrowRight className="h-4.5 w-4.5 stroke-[2.6] text-[#FF5613]" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* ================= MINIMAL BOTTOM SLIDE DOTS ================= */}
      <footer className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-start px-10 pb-8 xl:px-14">
        <div className="flex items-center gap-2">
          {VISUAL_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setVisualIdx(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === visualIdx ? 'w-8 bg-white' : 'w-2 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </footer>
    </div>
  );
}
