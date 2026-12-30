import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_NOTIFICATIONS,
  SAVED_ADDRESSES,
} from '../data/logistics';
import { fetchLiveAddress } from '../utils/liveLocation';

const STORAGE_KEY = 'ridebasket_logistics_v2';

const SEED_ORDERS = [
  {
    id: 'RB-5821',
    type: 'parcel',
    vehicleId: 'bike',
    vehicleName: 'Bike',
    vehicleImage: '/veh-bike.jpg',
    title: 'Documents · Okhla Industrial Area',
    pickupText: 'Sainik Farm, New Delhi',
    dropText: 'Okhla Industrial Area, Phase 3',
    parcelType: 'Documents',
    distanceKm: 6.4,
    status: 'delivered',
    stepIndex: 3,
    total: 88,
    payment: 'UPI',
    driver: { name: 'Rohan Sharma', rating: 4.9, plate: 'DL 03 MQ 4821' },
    otp: '4829',
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
  },
  {
    id: 'RB-4190',
    type: 'truck',
    vehicleId: 'truck',
    vehicleName: 'Mini-Truck',
    vehicleImage: '/veh-truck.jpg',
    title: 'Shop Stock · Nehru Place Hub',
    pickupText: 'Okhla Industrial Area',
    dropText: 'Nehru Place Hub, New Delhi',
    parcelType: 'Shop Stock',
    distanceKm: 4.8,
    status: 'completed',
    stepIndex: 3,
    total: 462,
    payment: 'UPI',
    driver: { name: 'Vikram Patel', rating: 4.9, plate: 'HR 26 LP 3319' },
    otp: '7314',
    createdAt: Date.now() - 1000 * 60 * 60 * 30,
  },
];

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const saved = useMemo(() => loadSavedState(), []);

  // Core navigation: 'home' | 'services' | 'orders' | 'account' | 'booking'
  const [activeTab, setActiveTab] = useState('home');
  const [serviceMode, setServiceMode] = useState('parcel'); // 'parcel' | 'truck'
  const [selectedVehicleId, setSelectedVehicleId] = useState('bike');
  const [scheduleSlot, setScheduleSlot] = useState('now');
  const [dropDraft, setDropDraft] = useState('');
  const [pickupDraft, setPickupDraft] = useState('');
  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropCoords, setDropCoords] = useState(null);
  const [bookingPackage, setBookingPackage] = useState({
    categoryId: 'tech',
    categoryLabel: 'Electronics',
    sizeId: 'medium',
    weight: '5 – 20 kg',
    fragile: true,
  });
  const [pendingBooking, setPendingBooking] = useState(null);
  const [promoDraft, setPromoDraft] = useState('FIRST20');
  const [bookingReceiver, setBookingReceiver] = useState(() => saved?.bookingReceiver || {
    name: '',
    phone: '',
    landmark: '',
    payer: 'sender', // 'sender' | 'receiver'
  });
  const [savedReceivers, setSavedReceivers] = useState(() => saved?.savedReceivers || []);

  // Addresses & Live GPS
  const [addresses, setAddresses] = useState(() => saved?.addresses || SAVED_ADDRESSES);
  const [activeAddress, setActiveAddress] = useState(() => saved?.activeAddress || {
    id: 'default-loc',
    label: 'Live',
    short: 'Sainik Farm, New Delhi',
    title: 'Sainik Farm',
    detail: 'Block B, Sainik Farm, New Delhi',
    isLive: false,
  });
  const [isLocating, setIsLocating] = useState(false);
  const [liveCoords, setLiveCoords] = useState(null);
  const [gpsAttempted, setGpsAttempted] = useState(false);

  // User data persisted
  const [orders, setOrders] = useState(() => saved?.orders || SEED_ORDERS);
  const [walletBalance, setWalletBalance] = useState(() =>
    typeof saved?.walletBalance === 'number' ? saved.walletBalance : 500
  );
  const [profile, setProfile] = useState(() =>
    saved?.profile || {
      name: 'Deepak Kumar',
      phone: '+91 98765 43210',
      email: 'deepak@gmail.com',
    }
  );
  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATIONS);

  // Overlays
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [isAppDownloadOpen, setIsAppDownloadOpen] = useState(false);
  const [appDownloadContext, setAppDownloadContext] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          addresses,
          activeAddress,
          orders,
          walletBalance,
          profile,
          bookingReceiver,
          savedReceivers,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [addresses, activeAddress, orders, walletBalance, profile, bookingReceiver, savedReceivers]);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const showToast = useCallback((message, tone = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  // Auto-fetch live GPS location + reverse geocode
  const detectLiveLocation = useCallback(
    async ({ silent = false } = {}) => {
      setIsLocating(true);
      try {
        const result = await fetchLiveAddress();
        const liveObj = {
          id: 'live-gps',
          label: 'Live GPS',
          short: result.short,
          title: result.title,
          detail: result.detail,
          isLive: true,
        };
        setActiveAddress(liveObj);
        setLiveCoords(result.coords);
        if (!silent) {
          showToast(`Live location updated: ${result.short}`);
        }
        return liveObj;
      } catch {
        if (!silent) {
          showToast('Enable location access to auto-detect your area', 'info');
        }
        return null;
      } finally {
        setIsLocating(false);
        setGpsAttempted(true);
      }
    },
    [showToast]
  );

  // Live status simulation for active parcel/truck deliveries
  useEffect(() => {
    const hasActive = orders.some((o) => o.status === 'active');
    if (!hasActive) return undefined;

    const timer = setInterval(() => {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.status !== 'active') return o;
          const nextStep = (o.stepIndex || 0) + 1;
          if (nextStep >= 3) {
            return { ...o, stepIndex: 3, status: 'delivered' };
          }
          return { ...o, stepIndex: nextStep };
        })
      );
    }, 9000);

    return () => clearInterval(timer);
  }, [orders]);

  const navigateTo = useCallback((tab, options = {}) => {
    if (options.mode) setServiceMode(options.mode);
    if (options.vehicleId) setSelectedVehicleId(options.vehicleId);
    if (typeof options.dropText === 'string') setDropDraft(options.dropText);
    if (options.promo) setPromoDraft(options.promo);

    // On Desktop (>= 1024px), redirect parcel/truck booking triggers to the App Download QR Modal!
    // Mobile (< 1024px) stays 100% locked with the native booking flow.
    const isBookingTab =
      tab === 'plan' || tab === 'package' || tab === 'booking' || tab === 'matching';
    if (isBookingTab && typeof window !== 'undefined' && window.innerWidth >= 1024) {
      setAppDownloadContext({
        vehicleId: options.vehicleId || null,
        mode: options.mode || null,
        promo: options.promo || null,
      });
      setIsAppDownloadOpen(true);
      return;
    }

    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openBooking = useCallback(({ vehicleId, dropText, mode, promo } = {}) => {
    if (mode) setServiceMode(mode);
    if (vehicleId) setSelectedVehicleId(vehicleId);
    if (typeof dropText === 'string') setDropDraft(dropText);
    if (promo) setPromoDraft(promo);

    // On Desktop (>= 1024px), show Download App QR Modal instead of mobile booking flow!
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      setAppDownloadContext({ vehicleId: vehicleId || null, mode: mode || null, promo: promo || null });
      setIsAppDownloadOpen(true);
      return;
    }

    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const createOrder = useCallback(
    (orderDetails, { redirect = true } = {}) => {
      if (orderDetails.payment === 'WALLET' && walletBalance >= orderDetails.total) {
        setWalletBalance((prev) => Math.max(0, prev - orderDetails.total));
      }

      const id = `RB-${Math.floor(1000 + Math.random() * 9000)}`;
      const newOrder = {
        id,
        ...orderDetails,
        status: 'active',
        stepIndex: 0,
        createdAt: Date.now(),
      };
      setOrders((prev) => [newOrder, ...prev]);
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          title: `${orderDetails.vehicleName} booked!`,
          body: `Order ${id} · OTP ${orderDetails.otp} ready for pickup handover.`,
          time: 'Just now',
          unread: true,
          tone: 'orange',
        },
        ...prev,
      ]);
      if (redirect) {
        showToast(`${orderDetails.vehicleName} booked! Partner arriving soon.`);
        setActiveTab('orders');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return newOrder;
    },
    [walletBalance, showToast]
  );

  const updateOrderStatus = useCallback((orderId, status, stepIndex) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status, stepIndex } : o))
    );
  }, []);

  const rateOrder = useCallback(
    (orderId, rating) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, userRating: rating } : o))
      );
      showToast(`Thanks for rating ${rating}★!`);
    },
    [showToast]
  );

  const addAddress = useCallback(
    (addr) => {
      const item = {
        id: `addr-${Date.now()}`,
        icon: addr.label.toLowerCase() === 'home' ? 'home' : 'work',
        short: addr.title,
        ...addr,
      };
      setAddresses((prev) => [item, ...prev]);
      setActiveAddress({ ...item, isLive: false });
      setIsLocationOpen(false);
      showToast(`Pickup set to ${item.short}`);
    },
    [showToast]
  );

  const selectAddress = useCallback(
    (addr) => {
      setActiveAddress({ ...addr, isLive: false });
      setIsLocationOpen(false);
      showToast(`Pickup set to ${addr.short || addr.title}`);
    },
    [showToast]
  );

  const saveReceiver = useCallback((rec) => {
    setBookingReceiver(rec);
    if (!rec.saveForLater || !rec.name || !rec.phone) return;
    setSavedReceivers((prev) => {
      const exists = prev.some((r) => r.phone === rec.phone);
      if (exists) {
        return prev.map((r) => (r.phone === rec.phone ? { ...r, ...rec } : r));
      }
      return [{ id: `rec-${Date.now()}`, ...rec }, ...prev].slice(0, 6);
    });
  }, []);

  const topUpWallet = useCallback(
    (amount) => {
      setWalletBalance((prev) => prev + amount);
      showToast(`₹${amount} added to RideBasket Wallet!`);
    },
    [showToast]
  );

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }, []);

  const triggerInstallApp = useCallback(async () => {
    if (!deferredInstallPrompt) {
      showToast('On phone browser, tap Menu / Share → "Add to Home Screen"', 'info');
      return;
    }
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      showToast('RideBasket installed to your home screen!');
    }
    setDeferredInstallPrompt(null);
  }, [deferredInstallPrompt, showToast]);

  const activeOrdersCount = useMemo(
    () => orders.filter((o) => o.status === 'active').length,
    [orders]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const value = {
    activeTab,
    setActiveTab,
    navigateTo,
    openBooking,
    serviceMode,
    setServiceMode,
    selectedVehicleId,
    setSelectedVehicleId,
    scheduleSlot,
    setScheduleSlot,
    dropDraft,
    setDropDraft,
    pickupDraft,
    setPickupDraft,
    pickupCoords,
    setPickupCoords,
    dropCoords,
    setDropCoords,
    bookingPackage,
    setBookingPackage,
    pendingBooking,
    setPendingBooking,
    promoDraft,
    setPromoDraft,
    bookingReceiver,
    setBookingReceiver,
    savedReceivers,
    saveReceiver,
    addresses,
    activeAddress,
    selectAddress,
    addAddress,
    isLocating,
    liveCoords,
    gpsAttempted,
    detectLiveLocation,
    orders,
    activeOrdersCount,
    createOrder,
    updateOrderStatus,
    rateOrder,
    walletBalance,
    topUpWallet,
    profile,
    setProfile,
    notifications,
    unreadCount,
    markAllRead,
    isLocationOpen,
    setIsLocationOpen,
    isInboxOpen,
    setIsInboxOpen,
    isAppDownloadOpen,
    setIsAppDownloadOpen,
    appDownloadContext,
    toasts,
    showToast,
    triggerInstallApp,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
