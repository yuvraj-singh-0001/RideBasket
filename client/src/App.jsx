import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import SplashScreen from './components/SplashScreen';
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

function AppShell({ onReplaySplash, splashPhase }) {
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

  // While splash video plays, app sits cleanly hidden behind it.
  // When 'revealing', the live app itself expands ONCE from bottom-left (z-50) over the video & leading rims!
  const shellVisibilityClass =
    splashPhase === 'playing'
      ? 'opacity-0 pointer-events-none fixed inset-0 overflow-hidden'
      : splashPhase === 'revealing'
      ? 'fixed inset-0 z-50 overflow-y-auto animate-app-corner-reveal will-change-[clip-path]'
      : 'relative z-10';

  return (
    <div
      className={`flex min-h-dvh flex-col bg-[#f6f5f3] text-slate-900 lg:bg-slate-50 ${shellVisibilityClass}`}
    >
      <div
        className={`flex min-h-dvh flex-col ${
          splashPhase === 'revealing' ? 'animate-app-inner-settle' : ''
        }`}
      >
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
    </div>
  );
}

export default function App() {
  // 'playing' -> 'revealing' -> 'done'
  const [splashPhase, setSplashPhase] = useState('playing');

  const handleRevealApp = () => {
    setSplashPhase('revealing');
  };

  const handleSplashFinish = () => {
    setSplashPhase('done');
  };

  const handleReplaySplash = () => {
    setSplashPhase('playing');
  };

  return (
    <AppProvider>
      <div className={`min-h-dvh ${splashPhase === 'done' ? 'bg-[#f6f5f3] lg:bg-slate-50' : 'bg-black'}`}>
        <AppShell onReplaySplash={handleReplaySplash} splashPhase={splashPhase} />
        {splashPhase !== 'done' && (
          <SplashScreen
            onRevealApp={handleRevealApp}
            onFinish={handleSplashFinish}
          />
        )}
      </div>
    </AppProvider>
  );
}
