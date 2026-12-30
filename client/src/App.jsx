import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import SplashScreen from './components/SplashScreen';
import OnboardingScreen from './views/OnboardingScreen';
import AuthScreen from './views/AuthScreen';
import DesktopNavbar from './components/DesktopNavbar';
import DesktopFooter from './components/DesktopFooter';
import {
  MobileAppHeader,
  MobileBottomNav,
} from './components/MobileAppShell';
import LocationSheet from './components/LocationSheet';
import InboxSheet from './components/InboxSheet';
import AppDownloadModal from './components/AppDownloadModal';
import ToastStack from './components/ToastStack';
import HomeView from './views/HomeView';
import PlanDeliveryView from './views/PlanDeliveryView';
import PackageDetailsView from './views/PackageDetailsView';
import ChooseVehicleView from './views/ChooseVehicleView';
import MatchingPartnerView from './views/MatchingPartnerView';
import ServicesView from './views/ServicesView';
import BookingView from './views/BookingView';
import OrdersView from './views/OrdersView';
import AccountView from './views/AccountView';

function AppShell({ onReplaySplash }) {
  const { activeTab, detectLiveLocation } = useApp();

  // Auto-fetch user's REAL live GPS location as soon as the main Home screen opens!
  useEffect(() => {
    detectLiveLocation({ silent: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderView = () => {
    switch (activeTab) {
      case 'plan':
        return <PlanDeliveryView />;
      case 'package':
        return <PackageDetailsView />;
      case 'services':
        return <ServicesView />;
      case 'booking':
        return <ChooseVehicleView />;
      case 'matching':
        return <MatchingPartnerView />;
      case 'orders':
        return <OrdersView />;
      case 'account':
        return <AccountView onReplaySplash={onReplaySplash} />;
      case 'home':
      default:
        return <HomeView />;
    }
  };

  const isFullScreenMobile =
    activeTab === 'plan' ||
    activeTab === 'package' ||
    activeTab === 'booking' ||
    activeTab === 'matching';

  return (
    <>
      <div className="flex min-h-dvh flex-col bg-white text-slate-900 lg:bg-slate-50 animate-fade-in">
        {/* Desktop Logistics Website Navbar */}
        <DesktopNavbar />

        {/* Mobile Native Parcel App Header (hidden on full-screen Plan Your Delivery) */}
        {!isFullScreenMobile && <MobileAppHeader />}

        {/* Main Content */}
        <main className={`flex-1 lg:pb-0 ${isFullScreenMobile ? 'pb-0' : 'pb-24'}`}>
          {renderView()}
        </main>

        {/* Desktop Footer */}
        <DesktopFooter />
      </div>

      {/* Mobile 4-Tab Bottom Navigation Bar (hidden on full-screen Plan Your Delivery) */}
      {!isFullScreenMobile && <MobileBottomNav />}

      {/* Adaptive Modals / Drawers */}
      <LocationSheet />
      <InboxSheet />
      <AppDownloadModal />
    </>
  );
}

function useDynamicThemeColor(stage, activeTab) {
  useEffect(() => {
    const color =
      stage === 'playing'
        ? '#000000'
        : stage === 'auth' || (stage === 'app' && activeTab === 'plan')
        ? '#110e0c'
        : stage === 'app' && activeTab === 'package'
        ? '#fff4ee'
        : '#ffffff';
    const statusBarStyle =
      color === '#ffffff' || color === '#fff4ee' ? 'default' : 'black-translucent';

    const applyMeta = () => {
      document.querySelectorAll('meta[name="theme-color"]').forEach((el) => el.remove());

      const configs = [
        { content: color },
        { content: color, media: '(prefers-color-scheme: light)' },
        { content: color, media: '(prefers-color-scheme: dark)' },
      ];
      configs.forEach(({ content, media }) => {
        const meta = document.createElement('meta');
        meta.setAttribute('name', 'theme-color');
        meta.setAttribute('content', content);
        if (media) meta.setAttribute('media', media);
        document.head.appendChild(meta);
      });

      const msMeta = document.querySelector('meta[name="msapplication-navbutton-color"]');
      if (msMeta) msMeta.setAttribute('content', color);

      const appleMeta = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
      if (appleMeta) appleMeta.setAttribute('content', statusBarStyle);

      document.documentElement.style.backgroundColor = color;
      document.body.style.backgroundColor = color;
    };

    if (stage === 'revealing') {
      const t = setTimeout(applyMeta, 520);
      return () => clearTimeout(t);
    }
    applyMeta();
    return undefined;
  }, [stage, activeTab]);
}

const SESSION_KEY = 'ridebasket_session_expires_at';
const SESSION_TTL_MS = 5 * 60 * 1000; // 5 minutes

function hasValidSession() {
  try {
    const expiresAt = Number(localStorage.getItem(SESSION_KEY) || '0');
    if (expiresAt > Date.now()) return true;
    if (expiresAt) localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore storage errors
  }
  return false;
}

function startSession() {
  try {
    localStorage.setItem(SESSION_KEY, String(Date.now() + SESSION_TTL_MS));
  } catch {
    // ignore storage errors
  }
}

function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}

function AppContent() {
  // Flow: 'playing' (splash video) -> 'revealing' (LIVE onboarding) -> 'onboarding' -> 'auth' -> 'app'
  // If user verified OTP within the last 5 minutes, skip splash/auth directly back to 'app' on refresh!
  const [stage, setStage] = useState(() => (hasValidSession() ? 'app' : 'playing'));
  const [showSplash, setShowSplash] = useState(() => !hasValidSession());
  const [lang, setLang] = useState('en');
  const [authStep, setAuthStep] = useState('details');

  const {
    activeTab,
    setActiveTab,
    isLocationOpen,
    setIsLocationOpen,
    isInboxOpen,
    setIsInboxOpen,
    showToast,
  } = useApp();

  // Keep latest state inside ref so the single popstate listener always sees fresh state
  const stateRef = useRef({});
  const tabHistoryRef = useRef(['home']);
  const lastBackPressRef = useRef(0);

  stateRef.current = {
    stage,
    authStep,
    activeTab,
    isLocationOpen,
    isInboxOpen,
  };

  useDynamicThemeColor(stage, activeTab);

  // Track in-app tab history so Back returns cleanly to the exact previous tab
  useEffect(() => {
    if (stage !== 'app') return;
    const hist = tabHistoryRef.current;
    if (hist[hist.length - 1] !== activeTab) {
      if (activeTab === 'home') {
        tabHistoryRef.current = ['home'];
      } else {
        tabHistoryRef.current = [...hist.slice(-8), activeTab];
      }
    }
  }, [activeTab, stage]);

  // ========== Native Android/iOS Hardware Back Button Handler ==========
  useEffect(() => {
    // Push one guard history entry so pressing hardware Back triggers popstate instead of closing the app!
    if (!window.history.state || !window.history.state.__rbGuard) {
      window.history.replaceState({ __rbBase: true }, '');
      window.history.pushState({ __rbGuard: true }, '');
    }

    const handlePopState = () => {
      const s = stateRef.current;

      // Ignore back presses while splash video is playing (keep user in app!)
      if (s.stage === 'playing' || s.stage === 'revealing') {
        window.history.pushState({ __rbGuard: true }, '');
        return;
      }

      // 1. Close open drawers / sheets first (just like native Android apps!)
      if (s.isLocationOpen) {
        setIsLocationOpen(false);
        window.history.pushState({ __rbGuard: true }, '');
        return;
      }
      if (s.isInboxOpen) {
        setIsInboxOpen(false);
        window.history.pushState({ __rbGuard: true }, '');
        return;
      }

      // 2. Auth OTP step -> step back to details form
      if (s.stage === 'auth' && s.authStep === 'otp') {
        setAuthStep('details');
        window.history.pushState({ __rbGuard: true }, '');
        return;
      }

      // 3. Auth details step -> step back to Onboarding screen
      if (s.stage === 'auth') {
        setStage('onboarding');
        window.history.pushState({ __rbGuard: true }, '');
        return;
      }

      // 4. Inside main app: pop previous tab cleanly back to Home
      if (s.stage === 'app' && s.activeTab !== 'home') {
        const hist = tabHistoryRef.current;
        if (hist.length > 1) {
          hist.pop();
          const prevTab = hist[hist.length - 1] || 'home';
          setActiveTab(prevTab);
        } else {
          setActiveTab('home');
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        window.history.pushState({ __rbGuard: true }, '');
        return;
      }

      // 5. At root screen (Home or Onboarding): require double-back within 2.2s to exit!
      const now = Date.now();
      if (now - lastBackPressRef.current < 2200) {
        // Allow actual exit on deliberate second back press
        window.history.back();
        return;
      }
      lastBackPressRef.current = now;
      showToast('Press back again to exit RideBasket', 'info');
      window.history.pushState({ __rbGuard: true }, '');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [setActiveTab, setIsInboxOpen, setIsLocationOpen, showToast]);

  const handleRevealStart = useCallback(() => {
    setStage('revealing');
  }, []);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
    setStage('onboarding');
  }, []);

  const handleGetStarted = useCallback(() => {
    setAuthStep('details');
    setStage('auth');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleAuthComplete = useCallback(() => {
    startSession();
    tabHistoryRef.current = ['home'];
    setActiveTab('home');
    setStage('app');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [setActiveTab]);

  const handleSkipToApp = useCallback(() => {
    tabHistoryRef.current = ['home'];
    setActiveTab('home');
    setStage('app');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [setActiveTab]);

  const handleReplaySplash = useCallback(() => {
    clearSession();
    setStage('playing');
    setShowSplash(true);
  }, []);

  const showOnboarding = stage === 'playing' || stage === 'revealing' || stage === 'onboarding';

  return (
    <div
      className={`min-h-dvh ${
        stage === 'app' ? 'bg-white lg:bg-slate-50' : stage === 'playing' ? 'bg-black' : stage === 'auth' ? 'bg-[#110e0c] lg:bg-[#f6f5f3]' : 'bg-white lg:bg-[#f6f5f3]'
      }`}
    >
      {showOnboarding && (
        <div
          className={
            stage === 'playing'
              ? 'pointer-events-none fixed inset-0 z-10 overflow-hidden opacity-0'
              : stage === 'revealing'
              ? 'pointer-events-none fixed inset-0 z-50 overflow-hidden animate-live-page-reveal'
              : 'relative z-10'
          }
          style={stage === 'revealing' ? { willChange: 'clip-path' } : undefined}
        >
          <OnboardingScreen
            lang={lang}
            onChangeLang={setLang}
            onGetStarted={handleGetStarted}
            onDesktopComplete={handleAuthComplete}
            onSkip={handleSkipToApp}
            className={stage === 'revealing' ? 'animate-live-page-settle' : ''}
          />
        </div>
      )}

      {stage === 'auth' && (
        <AuthScreen
          lang={lang}
          onChangeLang={setLang}
          step={authStep}
          onStepChange={setAuthStep}
          onBack={() => setStage('onboarding')}
          onComplete={handleAuthComplete}
        />
      )}

      {showSplash && (
        <SplashScreen
          onRevealStart={handleRevealStart}
          onFinish={handleSplashFinish}
        />
      )}

      {stage === 'app' && <AppShell onReplaySplash={handleReplaySplash} />}

      {stage !== 'playing' && stage !== 'revealing' && <ToastStack />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
