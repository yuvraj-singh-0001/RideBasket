import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Briefcase,
  ChevronDown,
  Clock,
  Globe,
  Home,
  Loader2,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Mic,
  Package,
  Plus,
  Star,
  X,
} from 'lucide-react';
import {
  CITY_LOCATIONS,
  DROP_SUGGESTIONS,
  SCHEDULE_OPTIONS,
  VEHICLES,
} from '../data/logistics';
import { searchLivePlaces } from '../utils/liveLocation';
import { useApp } from '../context/AppContext';
import BrandLogo from '../components/BrandLogo';
import RouteMap from '../components/RouteMap';
import ReceiverDetailsSheet from '../components/ReceiverDetailsSheet';
import planHeroImg from '../assets/plan-hero.jpg';

export default function PlanDeliveryView() {
  const {
    activeAddress,
    addresses,
    liveCoords,
    pickupCoords,
    detectLiveLocation,
    isLocating,
    scheduleSlot,
    setScheduleSlot,
    serviceMode,
    selectedVehicleId,
    setDropDraft,
    setPickupDraft,
    setPickupCoords,
    setDropCoords,
    navigateTo,
    setIsLocationOpen,
    bookingReceiver,
    showToast,
  } = useApp();

  // Dual editable Uber-style inputs
  const [pickupQuery, setPickupQuery] = useState(
    activeAddress.short || activeAddress.detail || activeAddress.title || ''
  );
  const [dropQuery, setDropQuery] = useState('');
  const [activeField, setActiveField] = useState('drop'); // 'pickup' | 'drop'
  const [pickupSelected, setPickupSelected] = useState(
    Boolean(activeAddress.short || activeAddress.title)
  );
  const [dropSelected, setDropSelected] = useState(false);

  const [extraStops, setExtraStops] = useState([]);
  const [intercity, setIntercity] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  // Detect mobile soft keyboard OR active typing focus -> slide Pickup/Drop card straight to top!
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const compactMode = keyboardOpen || inputFocused;

  // Live Nominatim search state
  const [liveResults, setLiveResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Popovers & sheets
  const [showReceiverSheet, setShowReceiverSheet] = useState(false);
  const [showMapSheet, setShowMapSheet] = useState(false);
  const [listening, setListening] = useState(false);

  const pickupInputRef = useRef(null);
  const dropInputRef = useRef(null);

  const activeVehicle =
    VEHICLES.find((v) => v.id === (serviceMode === 'truck' ? 'truck' : selectedVehicleId)) ||
    VEHICLES[0];

  const calcEstPrice = (kmNum) => {
    const k = typeof kmNum === 'number' && kmNum > 0 ? kmNum : 6;
    return Math.round(activeVehicle.baseFare + k * activeVehicle.perKm);
  };

  // Ensure keyboard NEVER auto-opens when landing on Plan Your Delivery
  useEffect(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, []);

  // Detect mobile soft keyboard open/close cleanly!
  // On Android Chrome, closing keyboard via 'v' button does NOT always fire blur(),
  // so when keyboard closes we automatically clear inputFocused to bring back the hero & image!
  const wasKeyboardOpenRef = useRef(false);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return undefined;
    const baseH = Math.max(window.innerHeight, document.documentElement.clientHeight);
    const onResize = () => {
      const isOpen = window.innerWidth < 1024 && vv.height < baseH * 0.78;
      if (wasKeyboardOpenRef.current && !isOpen) {
        setInputFocused(false);
        pickupInputRef.current?.blur();
        dropInputRef.current?.blur();
      }
      wasKeyboardOpenRef.current = isOpen;
      setKeyboardOpen(isOpen);
    };
    onResize();
    vv.addEventListener('resize', onResize);
    return () => vv.removeEventListener('resize', onResize);
  }, []);

  // Keep Chrome mobile top status/address bar synced EXACTLY to visible screen top color:
  // white (#ffffff) when compact search bar is at top, dark (#110e0c) when dark hero is visible!
  useEffect(() => {
    const color = compactMode ? '#ffffff' : '#110e0c';
    const statusStyle = compactMode ? 'default' : 'black-translucent';

    document.querySelectorAll('meta[name="theme-color"]').forEach((el) => el.remove());
    [
      { content: color },
      { content: color, media: '(prefers-color-scheme: light)' },
      { content: color, media: '(prefers-color-scheme: dark)' },
    ].forEach(({ content, media }) => {
      const meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      meta.setAttribute('content', content);
      if (media) meta.setAttribute('media', media);
      document.head.appendChild(meta);
    });

    const appleMeta = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (appleMeta) appleMeta.setAttribute('content', statusStyle);

    document.documentElement.style.backgroundColor = color;
    document.body.style.backgroundColor = color;
  }, [compactMode]);

  // Sync pickup if live GPS arrives
  useEffect(() => {
    if (activeAddress.isLive && activeAddress.short && !pickupSelected) {
      setPickupQuery(activeAddress.short);
      setPickupSelected(true);
    }
  }, [activeAddress, pickupSelected]);

  const currentQuery = activeField === 'pickup' ? pickupQuery : dropQuery;

  // Debounced live Nominatim search
  useEffect(() => {
    const q = currentQuery.trim();
    if (q.length < 2) {
      setLiveResults([]);
      setIsSearching(false);
      return undefined;
    }

    const controller = new AbortController();
    setIsSearching(true);

    const timer = setTimeout(async () => {
      try {
        const results = await searchLivePlaces(q, liveCoords, controller.signal);
        setLiveResults(results);
      } catch (err) {
        if (err?.name !== 'AbortError') setLiveResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 320);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [currentQuery, liveCoords]);

  const currentSchedule =
    SCHEDULE_OPTIONS.find((s) => s.id === scheduleSlot) || SCHEDULE_OPTIONS[0];

  const fallbackSuggestions = useMemo(() => {
    const q = currentQuery.trim().toLowerCase();
    return DROP_SUGGESTIONS.filter((item) => {
      const modeMatch = intercity ? item.city === 'intercity' : item.city === 'local';
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q);
      return q ? textMatch : modeMatch;
    });
  }, [currentQuery, intercity]);

  const displayedSuggestions = useMemo(() => {
    const q = currentQuery.trim();
    const raw =
      q.length >= 2
        ? liveResults.length > 0
          ? liveResults
          : fallbackSuggestions
        : fallbackSuggestions;

    // Deduplicate cleanly so the same location never appears twice
    const seen = new Set();
    return raw.filter((item) => {
      const key = `${item.title}`.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [currentQuery, liveResults, fallbackSuggestions]);

  const bothReady =
    pickupQuery.trim().length >= 2 &&
    dropQuery.trim().length >= 2 &&
    (pickupSelected || pickupQuery.trim().length >= 3) &&
    (dropSelected || dropQuery.trim().length >= 3);

  const handleContinueToBooking = () => {
    if (!pickupQuery.trim()) {
      setActiveField('pickup');
      pickupInputRef.current?.focus();
      showToast('Please enter pickup location', 'info');
      return;
    }
    if (!dropQuery.trim()) {
      setActiveField('drop');
      dropInputRef.current?.focus();
      showToast('Please enter drop location', 'info');
      return;
    }
    // Save selected drop & jump directly into "What are you sending?" (Step 1 of 2)!
    setDropDraft(dropQuery.trim());
    navigateTo('package', { mode: serviceMode });
  };

  const handleReceiverSaved = () => {
    setShowReceiverSheet(false);
    // Step 2: Go straight to Parcel Category & Weight ("What are you sending?")
    setPickupDraft(pickupQuery.trim());
    setDropDraft(dropQuery.trim());
    navigateTo('package', { mode: serviceMode });
  };

  const handleClearPickup = () => {
    setPickupQuery('');
    setPickupSelected(false);
    setLiveResults([]);
    setActiveField('pickup');
    pickupInputRef.current?.focus();
  };

  const handleClearDrop = () => {
    setDropQuery('');
    setDropSelected(false);
    setLiveResults([]);
    setActiveField('drop');
    dropInputRef.current?.focus();
  };

  const handlePickSuggestion = (itemOrLabel, maybeCoords = null) => {
    const label =
      typeof itemOrLabel === 'string'
        ? itemOrLabel
        : `${itemOrLabel.title}${
            itemOrLabel.detail && itemOrLabel.detail !== itemOrLabel.title
              ? `, ${itemOrLabel.detail.split(',').slice(0, 2).join(',')}`
              : ''
          }`;
    const coords = typeof itemOrLabel === 'object' ? itemOrLabel.coords : maybeCoords;

    if (activeField === 'pickup') {
      setPickupQuery(label);
      setPickupSelected(true);
      setPickupDraft(label);
      if (coords) setPickupCoords(coords);
      setLiveResults([]);
      if (dropQuery.trim().length >= 2) {
        setInputFocused(false);
        pickupInputRef.current?.blur();
        dropInputRef.current?.blur();
        setDropDraft(dropQuery.trim());
        // Step 1 complete -> open Receiver Details sheet!
        setTimeout(() => setShowReceiverSheet(true), 220);
      } else {
        setActiveField('drop');
        setTimeout(() => dropInputRef.current?.focus(), 80);
      }
    } else {
      setDropQuery(label);
      setDropSelected(true);
      setDropDraft(label);
      if (coords) setDropCoords(coords);
      setLiveResults([]);
      setInputFocused(false);
      dropInputRef.current?.blur();
      // Both Pickup & Drop filled -> open Receiver Details sheet first!
      if (pickupQuery.trim().length >= 2) {
        setPickupDraft(pickupQuery.trim());
        if (liveCoords && !pickupCoords) setPickupCoords(liveCoords);
        setTimeout(() => setShowReceiverSheet(true), 220);
      }
    }
  };

  const handleSwap = () => {
    const nextPickup = dropQuery;
    const nextDrop = pickupQuery;
    setPickupQuery(nextPickup);
    setDropQuery(nextDrop);
    setPickupSelected(Boolean(nextPickup.trim()));
    setDropSelected(Boolean(nextDrop.trim()));
  };

  const handleUseGpsForPickup = async () => {
    const res = await detectLiveLocation({ silent: false });
    if (res?.short) {
      setPickupQuery(res.short);
      setPickupSelected(true);
      setLiveResults([]);
      // Close keyboard cleanly without jumping focus unexpectedly
      setInputFocused(false);
      pickupInputRef.current?.blur();
      dropInputRef.current?.blur();
    }
  };

  const handleAddStop = () => {
    if (extraStops.length >= 2) {
      showToast('Max 2 extra stops allowed per trip', 'info');
      return;
    }
    setExtraStops((prev) => [...prev, '']);
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast('Voice search not supported on this browser', 'info');
      return;
    }
    try {
      const rec = new SpeechRecognition();
      rec.lang = 'en-IN';
      setListening(true);
      rec.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript || '';
        if (transcript) {
          if (activeField === 'pickup') {
            setPickupQuery(transcript);
            setPickupSelected(false);
          } else {
            setDropQuery(transcript);
            setDropSelected(false);
          }
        }
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
    }
  };

  return (
    <div
      className={`min-h-dvh transition-colors duration-200 lg:flex lg:items-start lg:justify-center lg:bg-[#f6f5f3] lg:px-6 lg:py-8 ${
        compactMode ? 'bg-white' : 'bg-[#110e0c]'
      }`}
    >
      <div className="relative flex min-h-dvh w-full flex-col bg-white shadow-[0_20px_60px_rgba(15,23,42,0.1)] lg:min-h-[700px] lg:max-w-[520px] lg:overflow-hidden lg:rounded-[2.25rem]">
        {/* ================= DARK HERO HEADER (Completely hidden while searching so search sits right at TOP!) ================= */}
        {!compactMode && (
          <div className="relative overflow-hidden bg-[#110e0c] px-4 pt-[max(0.9rem,env(safe-area-inset-top))] pb-14 text-white lg:px-5 lg:pt-5 lg:pb-14">
            {/* Bundled 3D Dark Route + Mini-Truck + Pin Graphic */}
            {!heroImgError && (
              <>
                <img
                  src={planHeroImg}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  onError={() => setHeroImgError(true)}
                  className="pointer-events-none absolute top-0 right-0 h-full w-[78%] object-cover object-right mix-blend-lighten opacity-95 select-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-[#110e0c] via-[#110e0c]/80 to-transparent"
                />
              </>
            )}

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                aria-label="Back to home"
                className="tap-scale flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <h1 className="text-[15.5px] font-extrabold tracking-tight text-white">
                Plan Your Delivery
              </h1>

              <BrandLogo size="xs" showWordmark={false} />
            </div>

            {/* Pill Row: Receiver pill appears once both Pickup & Drop are selected */}
            {bothReady && (
              <div className="relative z-20 mt-4 flex justify-end animate-pop-in">
                <button
                  type="button"
                  onClick={() => setShowReceiverSheet(true)}
                  className="tap-scale inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF5613] to-[#ff6b2b] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-[0_8px_20px_rgba(255,86,19,0.35)]"
                >
                  <Package className="h-3.5 w-3.5 shrink-0" />
                  <span className="max-w-[150px] truncate">
                    Receiver: {bookingReceiver?.name ? bookingReceiver.name.split(' ')[0] : 'Add Details'}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-white/90" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ================= PICKUP / DROP CARD (Sits right at top edge with ← arrow when searching!) ================= */}
        <div
          className={`relative z-10 transition-all duration-200 lg:-mt-8 lg:px-4 ${
            compactMode
              ? 'mt-0 border-b border-slate-100 bg-white px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 shadow-xs'
              : '-mt-8 px-4'
          }`}
        >
          <div
            className={`rounded-3xl bg-white transition-all duration-200 lg:border lg:border-slate-100 lg:p-3.5 lg:shadow-[0_18px_46px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.05)] ${
              compactMode
                ? 'p-0 shadow-none'
                : 'border border-slate-100 p-3.5 shadow-[0_18px_46px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.05)]'
            }`}
          >
            <div className="flex items-start gap-2">
              {compactMode && (
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setInputFocused(false);
                    pickupInputRef.current?.blur();
                    dropInputRef.current?.blur();
                  }}
                  aria-label="Close search"
                  className="tap-scale mt-2.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
                >
                  <ArrowLeft className="h-4.5 w-4.5" />
                </button>
              )}
              <div className="flex min-w-0 flex-1 gap-2.5">
              {/* Vertical Route Connector */}
              <div className="flex flex-col items-center pt-4 pb-5">
                <span className="h-3 w-3 shrink-0 rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
                <span className="my-1.5 flex-1 border-l-2 border-dashed border-slate-200" />
                {extraStops.map((_, idx) => (
                  <React.Fragment key={idx}>
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400 ring-2 ring-amber-50" />
                    <span className="my-1.5 flex-1 border-l-2 border-dashed border-slate-200" />
                  </React.Fragment>
                ))}
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] bg-[#FF5613] shadow-sm shadow-orange-500/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
              </div>

              {/* Dual Editable Inputs */}
              <div className="min-w-0 flex-1 space-y-2">
                {/* PICKUP FROM */}
                <div className="flex items-center gap-2">
                  <div
                    className={`flex flex-1 items-center gap-2 rounded-2xl border-[1.5px] px-3 py-2 transition-all ${
                      activeField === 'pickup'
                        ? 'border-emerald-500 bg-emerald-50/30 shadow-[0_4px_14px_rgba(16,185,129,0.12)]'
                        : 'border-slate-200/80 bg-slate-50/60'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-slate-400">
                        Pickup From
                      </div>
                      <input
                        ref={pickupInputRef}
                        type="text"
                        enterKeyHint="done"
                        value={pickupQuery}
                        onFocus={() => {
                          setActiveField('pickup');
                          setInputFocused(true);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            e.currentTarget.blur();
                            setInputFocused(false);
                          }
                        }}
                        onChange={(e) => {
                          setPickupQuery(e.target.value);
                          setPickupSelected(false);
                        }}
                        placeholder="Search pickup location"
                        className="w-full bg-transparent text-[13.5px] font-extrabold text-slate-900 placeholder:font-semibold placeholder:text-slate-400 focus:outline-none"
                      />
                    </div>

                    {pickupQuery ? (
                      <button
                        type="button"
                        aria-label="Clear pickup"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={handleClearPickup}
                        className="tap-scale flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200/90 text-slate-600 hover:bg-slate-300"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        aria-label="Use live GPS"
                        onClick={handleUseGpsForPickup}
                        className="tap-scale flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"
                      >
                        <LocateFixed className={`h-3.5 w-3.5 ${isLocating ? 'animate-spin' : ''}`} />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleSwap}
                    aria-label="Swap pickup and drop"
                    className="tap-scale flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-600 shadow-[0_4px_12px_rgba(15,23,42,0.06)] hover:border-orange-300 hover:text-[#FF5613]"
                  >
                    <ArrowUpDown className="h-4 w-4" />
                  </button>
                </div>

                {/* Extra Multi-Stops */}
                {extraStops.map((stopVal, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
                  >
                    <input
                      type="text"
                      value={stopVal}
                      onChange={(e) =>
                        setExtraStops((prev) =>
                          prev.map((v, i) => (i === idx ? e.target.value : v))
                        )
                      }
                      placeholder={`Stop ${idx + 1} address`}
                      className="min-w-0 flex-1 bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setExtraStops((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-slate-400 hover:text-rose-500"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}

                {/* DROP LOCATION */}
                <div className="flex items-center gap-2">
                  <div
                    className={`flex flex-1 items-center gap-2 rounded-2xl border-[1.5px] px-3 py-2 transition-all ${
                      activeField === 'drop'
                        ? 'border-[#FF5613] bg-orange-50/25 shadow-[0_6px_18px_rgba(255,86,19,0.12)]'
                        : 'border-slate-200/80 bg-slate-50/60'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-[#FF5613]/85">
                        Drop Location
                      </div>
                      <input
                        ref={dropInputRef}
                        type="text"
                        enterKeyHint="done"
                        value={dropQuery}
                        onFocus={() => {
                          setActiveField('drop');
                          setInputFocused(true);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            e.currentTarget.blur();
                            setInputFocused(false);
                          }
                        }}
                        onChange={(e) => {
                          setDropQuery(e.target.value);
                          setDropSelected(false);
                        }}
                        placeholder="Where to deliver?"
                        className="w-full bg-transparent text-[14px] font-extrabold text-slate-900 placeholder:font-bold placeholder:text-[#FF5613] focus:outline-none"
                      />
                    </div>

                    {dropQuery ? (
                      <button
                        type="button"
                        aria-label="Clear drop"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={handleClearDrop}
                        className="tap-scale flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[#FF5613]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleVoiceSearch}
                        aria-label="Voice search"
                        className={`tap-scale rounded-full p-1.5 transition-colors ${
                          listening
                            ? 'bg-[#FF5613] text-white animate-pulse'
                            : 'text-[#FF5613] hover:bg-orange-100'
                        }`}
                      >
                        <Mic className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleAddStop}
                    title="Add extra stop"
                    className="tap-scale flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#141211] text-white shadow-[0_6px_16px_rgba(20,18,17,0.26)] hover:bg-neutral-800"
                  >
                    <Plus className="h-4.5 w-4.5 stroke-[2.4]" />
                  </button>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* ================= SAVED QUICK CHIPS (Hidden in compact search mode so 3–5 suggestions fit above keyboard!) ================= */}
        {!compactMode && (
          <div className="no-scrollbar flex gap-2.5 overflow-x-auto px-4 pt-4 pb-1">
            <button
              type="button"
              onClick={() =>
                handlePickSuggestion(addresses[0]?.detail || 'Block B, Sainik Farm, New Delhi')
              }
              className="tap-scale flex shrink-0 items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 text-left shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:border-orange-200"
            >
              <Home className="h-4.5 w-4.5 text-slate-700" />
              <div>
                <div className="text-xs font-extrabold text-slate-900">Home</div>
                <div className="text-[10.5px] font-medium text-slate-400">
                  {(addresses[0]?.short || 'Sainik Farm').split(',')[0]}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setIsLocationOpen(true)}
              className="tap-scale flex shrink-0 items-center gap-2 rounded-2xl border border-slate-100 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-900 shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:border-orange-200"
            >
              <Briefcase className="h-4 w-4 text-slate-700" />
              Add Work
            </button>

            <button
              type="button"
              onClick={() => setIsLocationOpen(true)}
              className="tap-scale flex shrink-0 items-center gap-2 rounded-2xl border border-slate-100 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-900 shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:border-orange-200"
            >
              <Star className="h-4 w-4 fill-[#FF5613] text-[#FF5613]" />
              Saved Places
            </button>
          </div>
        )}

        {/* ================= UBER-STYLE LIVE SUGGESTIONS LIST (With Distance + Estimated Price!) ================= */}
        <div
          className={`flex-1 divide-y divide-slate-100 overflow-y-auto px-4 pt-2 ${
            compactMode && !bothReady ? 'pb-6' : 'pb-24'
          }`}
        >
          <div className="flex items-center justify-between pb-2 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
            <span>
              {activeField === 'pickup' ? 'Select Pickup Location' : 'Select Drop Location'}
            </span>
            {isSearching && (
              <span className="inline-flex items-center gap-1 text-[#FF5613] normal-case tracking-normal">
                <Loader2 className="h-3 w-3 animate-spin" />
                Searching...
              </span>
            )}
          </div>

          {activeField === 'pickup' && (
            <button
              type="button"
              onClick={handleUseGpsForPickup}
              className="tap-scale mb-2 flex w-full items-center gap-3.5 rounded-2xl bg-emerald-50/80 px-3 py-3 text-left"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm">
                <LocateFixed className={`h-4 w-4 ${isLocating ? 'animate-spin' : ''}`} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-extrabold text-emerald-900">
                  Use Current Live GPS Location
                </div>
                <div className="text-[11px] font-medium text-emerald-700">
                  Auto-detect your exact street
                </div>
              </div>
            </button>
          )}

          {currentQuery.trim().length >= 2 && !isSearching && displayedSuggestions.length === 0 && (
            <div className="py-8 text-center text-xs font-semibold text-slate-400">
              No matching places found. Try typing a nearby area or city.
            </div>
          )}

          {displayedSuggestions.map((item) => {
            const estPrice = activeField === 'drop' ? calcEstPrice(item.estKm) : null;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePickSuggestion(item)}
                className="tap-scale flex w-full items-center gap-3 py-3.5 text-left transition-colors hover:bg-slate-50/80"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                  {item.isLiveResult ? (
                    <MapPin className="h-4.5 w-4.5 text-[#FF5613]" />
                  ) : (
                    <MapIcon className="h-4.5 w-4.5" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14px] font-extrabold text-slate-900">
                    {item.title}
                  </div>
                  <div className="truncate text-[12px] font-medium text-slate-400">
                    {item.detail}
                  </div>
                </div>

                {/* Distance + Est. Price Stack */}
                <div className="flex shrink-0 flex-col items-end gap-0.5">
                  {item.km && (
                    <span className="rounded-full bg-[#fff1e9] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#ea4508]">
                      {item.km}
                    </span>
                  )}
                  {estPrice !== null && (
                    <span className="text-[10.5px] font-extrabold text-slate-700">
                      ~₹{estPrice}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* ================= BOTTOM BAR (No Continue button needed — auto-redirects when both locations set!) ================= */}
        {!compactMode && (
          <div className="sticky right-0 bottom-0 left-0 z-20 flex items-center gap-3 border-t border-slate-100 bg-white/96 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_rgba(15,23,42,0.06)] backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                setIntercity((v) => !v);
                setActiveField('drop');
                setDropQuery('');
                setLiveResults([]);
              }}
              className={`tap-scale flex flex-1 items-center justify-center gap-2 rounded-full border py-3 text-[13px] font-extrabold transition-all shadow-[0_4px_14px_rgba(15,23,42,0.05)] ${
                intercity
                  ? 'border-[#141211] bg-[#141211] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <Globe className="h-4 w-4" />
              <span className="truncate">
                {intercity ? 'Local City' : 'Intercity / Other City'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowMapSheet(true)}
              className="tap-scale flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5613] to-[#ff6b2b] py-3 text-[13px] font-extrabold text-white shadow-[0_10px_24px_rgba(255,86,19,0.35)] hover:brightness-105"
            >
              <MapPin className="h-4 w-4" />
              <span>Pin on Map</span>
            </button>
          </div>
        )}

        {/* Receiver Details Bottom Sheet (Exact Mockup!) */}
        <ReceiverDetailsSheet
          isOpen={showReceiverSheet}
          onClose={() => setShowReceiverSheet(false)}
          onSaveAndContinue={handleReceiverSaved}
        />

        {/* Map Pin Modal */}
        {showMapSheet && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
            <div
              onClick={() => setShowMapSheet(false)}
              className="fixed inset-0 bg-slate-950/55 backdrop-blur-[2px]"
            />
            <div className="animate-sheet-up relative w-full max-w-md space-y-4 rounded-t-[2rem] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900">Pin Drop Location</h3>
                <button
                  type="button"
                  onClick={() => setShowMapSheet(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <RouteMap
                pickup={CITY_LOCATIONS[0]}
                drop={CITY_LOCATIONS[intercity ? 5 : 1]}
                vehicleEmoji="📍"
                className="h-56 w-full shadow-inner"
              />

              <button
                type="button"
                onClick={() => {
                  const chosen =
                    dropQuery.trim() ||
                    fallbackSuggestions[0]?.title ||
                    'Okhla Industrial Area Phase 3, New Delhi';
                  setDropQuery(chosen);
                  setDropSelected(true);
                  setShowMapSheet(false);
                  if (pickupQuery.trim().length >= 2) {
                    setPickupDraft(pickupQuery.trim());
                    setDropDraft(chosen);
                    setTimeout(() => setShowReceiverSheet(true), 180);
                  }
                }}
                className="tap-scale w-full rounded-2xl bg-[#FF5613] py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(255,86,19,0.3)]"
              >
                Confirm Pin
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
