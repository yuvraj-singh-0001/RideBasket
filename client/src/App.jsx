import React, { useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import SplashScreen from './components/SplashScreen';
import OnboardingScreen from './views/OnboardingScreen';
import DesktopNavbar from './components/DesktopNavbar';
import DesktopFooter from './components/DesktopFooter';
import {
  MobileAppHeader,
  MobileBottomNav,
  MobileFloatingCartBar,
} from './components/MobileAppShell';
import CartSheet from './components/CartSheet';
import LocationSheet from './components/LocationSheet';
import ProductDetailSheet from './components/ProductDetailSheet';
import ToastStack from './components/ToastStack';
import HomeView from './views/HomeView';
import BasketView from './views/BasketView';
import RidesView from './views/RidesView';
import ParcelView from './views/ParcelView';
import OrdersView from './views/OrdersView';
import ProfileView from './views/ProfileView';

function AppShell({ onReplaySplash }) {
  const { activeTab } = useApp();

  const renderView = () => {
    switch (activeTab) {
      case 'basket':
        return <BasketView />;
      case 'rides':
        return <RidesView />;
      case 'parcel':
        return <ParcelView />;
      case 'orders':
        return <OrdersView />;
      case 'profile':
        return <ProfileView onReplaySplash={onReplaySplash} />;
      case 'home':
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[#f6f5f3] text-slate-900 lg:bg-slate-50 animate-pop-in">
      {/* Desktop Website Top Navigation */}
      <DesktopNavbar />

      {/* Mobile Native-App Top Header */}
      <MobileAppHeader />

      {/* Main Content */}
      <main className="flex-1 pb-32 lg:pb-0">{renderView()}</main>

      {/* Desktop Website Footer */}
      <DesktopFooter />

      {/* Mobile Floating Mini-Cart & Bottom Navigation Bar */}
      <MobileFloatingCartBar />
      <MobileBottomNav />

      {/* Adaptive Modals / Bottom Sheets */}
      <CartSheet />
      <LocationSheet />
      <ProductDetailSheet />
      <ToastStack />
    </div>
  );
}

function useDynamicThemeColor(stage) {
  useEffect(() => {
    const color = stage === 'playing' ? '#000000' : '#ffffff';
    const statusBarStyle = color === '#000000' ? 'black-translucent' : 'default';

    // Update Chrome/Android status & address bar color live (replace tag to force Chrome repaint)
    const applyMeta = () => {
      document.querySelectorAll('meta[name="theme-color"]').forEach((el) => el.remove());
      const themeMeta = document.createElement('meta');
      themeMeta.setAttribute('name', 'theme-color');
      themeMeta.setAttribute('content', color);
      document.head.appendChild(themeMeta);

      const msMeta = document.querySelector('meta[name="msapplication-navbutton-color"]');
      if (msMeta) msMeta.setAttribute('content', color);

      const appleMeta = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
      if (appleMeta) appleMeta.setAttribute('content', statusBarStyle);

      document.documentElement.style.backgroundColor = color;
      document.body.style.backgroundColor = color;
    };

    if (stage === 'revealing') {
      // Wait briefly so status bar turns white right as the wave finishes sweeping up
      const t = setTimeout(applyMeta, 520);
      return () => clearTimeout(t);
    }
    applyMeta();
    return undefined;
  }, [stage]);
}

function AppContent() {
  // Flow: 'playing' (splash video) -> 'revealing' (LIVE onboarding expands directly inside corner circle!) -> 'onboarding' -> 'app'
  const [stage, setStage] = useState('playing');
  const [showSplash, setShowSplash] = useState(true);

  useDynamicThemeColor(stage);

  const handleRevealStart = () => {
    setStage('revealing');
  };

  const handleSplashFinish = () => {
    setShowSplash(false);
    setStage('onboarding');
  };

  const handleGetStarted = () => {
    setStage('app');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReplaySplash = () => {
    setStage('playing');
    setShowSplash(true);
  };

  const showOnboarding = stage === 'playing' || stage === 'revealing' || stage === 'onboarding';

  return (
    <div
      className={`min-h-dvh ${
        stage === 'app' ? 'bg-[#f6f5f3] lg:bg-slate-50' : stage === 'playing' ? 'bg-black' : 'bg-white lg:bg-[#f6f5f3]'
      }`}
    >
      {/* Keep Onboarding pre-mounted hidden underneath while video plays, then expand it LIVE at z-50 with overflow-hidden (no Android clip-path bug!) */}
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
            onGetStarted={handleGetStarted}
            className={stage === 'revealing' ? 'animate-live-page-settle' : ''}
          />
        </div>
      )}

      {showSplash && (
        <SplashScreen
          onRevealStart={handleRevealStart}
          onFinish={handleSplashFinish}
        />
      )}

      {stage === 'app' && <AppShell onReplaySplash={handleReplaySplash} />}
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
