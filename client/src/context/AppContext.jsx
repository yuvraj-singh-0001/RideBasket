import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { PRODUCTS, PROMO_CODES } from '../data/catalog';
import { SAVED_ADDRESSES } from '../data/places';

const STORAGE_KEY = 'ridebasket_state_v1';

const SEED_ORDERS = [
  {
    id: 'RB-8421',
    type: 'basket',
    title: 'Fresh Basket Order',
    subtitle: '3 items · Delivered in 9 min',
    status: 'delivered',
    stepIndex: 3,
    total: 382,
    payment: 'UPI',
    addressLabel: 'Home · Indiranagar 100ft Rd',
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
    items: [
      { id: 'p1', name: 'Organic Hass Avocados', qty: 1, price: 189, emoji: '🥑' },
      { id: 'p5', name: 'A2 Full Cream Milk', qty: 1, price: 88, emoji: '🥛' },
      { id: 'p10', name: 'Butter Croissants', qty: 1, price: 149, emoji: '🥐' },
    ],
  },
  {
    id: 'RD-3904',
    type: 'ride',
    title: 'RB Bike · MG Road Metro',
    subtitle: 'Indiranagar 100ft Rd → MG Road Metro',
    status: 'completed',
    stepIndex: 3,
    total: 64,
    payment: 'Wallet',
    driver: { name: 'Rohan Sharma', rating: 4.9, plate: 'KA 03 MQ 4821' },
    distanceKm: 4.6,
    otp: '4829',
    createdAt: Date.now() - 1000 * 60 * 60 * 26,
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

  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState(() => saved?.cart || {});
  const [promoCode, setPromoCode] = useState(() => saved?.promoCode || null);
  const [tip, setTip] = useState(() => (typeof saved?.tip === 'number' ? saved.tip : 10));
  const [selectedPayment, setSelectedPayment] = useState(() => saved?.selectedPayment || 'upi');
  const [addresses, setAddresses] = useState(() => saved?.addresses || SAVED_ADDRESSES);
  const [activeAddressId, setActiveAddressId] = useState(() => saved?.activeAddressId || SAVED_ADDRESSES[0].id);
  const [walletBalance, setWalletBalance] = useState(() => (typeof saved?.walletBalance === 'number' ? saved.walletBalance : 500));
  const [orders, setOrders] = useState(() => saved?.orders || SEED_ORDERS);
  const [profile, setProfile] = useState(() => saved?.profile || {
    name: 'Deepak Kumar',
    phone: '+91 98765 43210',
    email: 'deepak@ridebasket.app',
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [rideRoute, setRideRoute] = useState({ pickupId: 'loc1', dropId: 'loc3' });

  // Overlays / bottom sheets
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);

  // Persist user data
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart,
          promoCode,
          tip,
          selectedPayment,
          addresses,
          activeAddressId,
          walletBalance,
          orders,
          profile,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [cart, promoCode, tip, selectedPayment, addresses, activeAddressId, walletBalance, orders, profile]);

  // Capture PWA beforeinstallprompt so mobile users can install like a real app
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

  const activeAddress = useMemo(
    () => addresses.find((a) => a.id === activeAddressId) || addresses[0],
    [addresses, activeAddressId]
  );

  // Cart calculations
  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = PRODUCTS.find((p) => p.id === id);
        return product ? { ...product, qty } : null;
      })
      .filter(Boolean);
  }, [cart]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );

  const cartMrpTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.mrp * item.qty, 0),
    [cartItems]
  );

  const cartSavings = Math.max(0, cartMrpTotal - cartSubtotal);
  const freeDeliveryThreshold = 199;
  const activePromo = promoCode ? PROMO_CODES[promoCode] : null;
  const rawDeliveryFee = cartSubtotal === 0 || cartSubtotal >= freeDeliveryThreshold ? 0 : 25;
  const deliveryFee = activePromo?.type === 'delivery' ? 0 : rawDeliveryFee;
  const handlingFee = cartSubtotal > 0 ? 5 : 0;

  const promoDiscount = useMemo(() => {
    if (!activePromo || cartSubtotal < activePromo.minOrder) return 0;
    if (activePromo.type === 'flat') return activePromo.value;
    if (activePromo.type === 'percent') {
      return Math.min(Math.round((cartSubtotal * activePromo.value) / 100), activePromo.maxDiscount || 100);
    }
    return 0;
  }, [activePromo, cartSubtotal]);

  const cartTotal = Math.max(
    0,
    cartSubtotal + deliveryFee + handlingFee + (cartSubtotal > 0 ? tip : 0) - promoDiscount
  );

  const addToCart = useCallback((productId) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  }, []);

  const decrementCart = useCallback((productId) => {
    setCart((prev) => {
      const nextQty = (prev[productId] || 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: nextQty };
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart({});
    setPromoCode(null);
  }, []);

  const applyPromo = useCallback((rawCode) => {
    const code = rawCode.trim().toUpperCase();
    const promo = PROMO_CODES[code];
    if (!promo) {
      showToast('Invalid promo code. Try FIRST50 or RIDE10', 'error');
      return false;
    }
    if (cartSubtotal < promo.minOrder) {
      showToast(`Add ₹${promo.minOrder - cartSubtotal} more to use ${code}`, 'error');
      return false;
    }
    setPromoCode(code);
    showToast(`${code} applied successfully!`);
    return true;
  }, [cartSubtotal, showToast]);

  const removePromo = useCallback(() => {
    setPromoCode(null);
    showToast('Promo code removed', 'info');
  }, [showToast]);

  const placeBasketOrder = useCallback(() => {
    if (cartItems.length === 0) return null;
    if (selectedPayment === 'wallet' && walletBalance < cartTotal) {
      showToast('Insufficient wallet balance. Top up or choose UPI.', 'error');
      return null;
    }
    if (selectedPayment === 'wallet') {
      setWalletBalance((prev) => Math.max(0, prev - cartTotal));
    }

    const orderId = `RB-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      type: 'basket',
      title: 'Express Basket Order',
      subtitle: `${cartCount} ${cartCount === 1 ? 'item' : 'items'} · ETA 9 mins`,
      status: 'active',
      stepIndex: 0,
      total: cartTotal,
      payment: selectedPayment.toUpperCase(),
      addressLabel: `${activeAddress.label} · ${activeAddress.title}`,
      createdAt: Date.now(),
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        qty: item.qty,
        price: item.price,
        emoji: item.emoji,
      })),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart({});
    setPromoCode(null);
    setIsCartOpen(false);
    setActiveTab('orders');
    showToast(`Order ${orderId} confirmed! Arriving in 9 mins.`);
    return newOrder;
  }, [cartItems, cartCount, cartTotal, selectedPayment, walletBalance, activeAddress, showToast]);

  const createRideOrder = useCallback((rideDetails) => {
    let effectivePayment = rideDetails.payment;
    if (rideDetails.payment === 'WALLET' && walletBalance < rideDetails.total) {
      effectivePayment = 'UPI';
      showToast('Low wallet balance. Switched to UPI.', 'info');
    } else if (rideDetails.payment === 'WALLET') {
      setWalletBalance((prev) => Math.max(0, prev - rideDetails.total));
    }

    const orderId = `RD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      type: 'ride',
      ...rideDetails,
      payment: effectivePayment,
      status: 'active',
      stepIndex: 0,
      createdAt: Date.now(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    showToast(`${rideDetails.vehicleName} booked! Captain is on the way.`);
    return newOrder;
  }, [walletBalance, showToast]);

  const createParcelOrder = useCallback((parcelDetails) => {
    const orderId = `PK-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      type: 'parcel',
      ...parcelDetails,
      status: 'active',
      stepIndex: 0,
      createdAt: Date.now(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    showToast(`Parcel ${orderId} scheduled for pickup!`);
    return newOrder;
  }, [showToast]);

  const updateOrderStatus = useCallback((orderId, status, stepIndex) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status, stepIndex } : o))
    );
  }, []);

  const rateOrder = useCallback((orderId, rating) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, userRating: rating } : o))
    );
    showToast(`Thanks for rating ${rating}★!`);
  }, [showToast]);

  const addAddress = useCallback((address) => {
    const newAddr = {
      id: `addr-${Date.now()}`,
      eta: '10 mins',
      tag: address.label.toLowerCase(),
      ...address,
    };
    setAddresses((prev) => [newAddr, ...prev]);
    setActiveAddressId(newAddr.id);
    setIsLocationOpen(false);
    showToast(`Delivering to ${newAddr.label}`);
  }, [showToast]);

  const topUpWallet = useCallback((amount) => {
    setWalletBalance((prev) => prev + amount);
    showToast(`₹${amount} added to RideBasket Wallet!`);
  }, [showToast]);

  const triggerInstallApp = useCallback(async () => {
    if (!deferredInstallPrompt) {
      showToast('On mobile browser, tap Share / Menu → "Add to Home Screen"', 'info');
      return;
    }
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      showToast('RideBasket installed to your home screen!');
    }
    setDeferredInstallPrompt(null);
  }, [deferredInstallPrompt, showToast]);

  // Smooth live progress simulation for active orders
  useEffect(() => {
    const hasActive = orders.some((o) => o.status === 'active');
    if (!hasActive) return;

    const timer = setInterval(() => {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.status !== 'active') return o;
          const nextStep = (o.stepIndex || 0) + 1;
          if (nextStep >= 3) {
            return {
              ...o,
              stepIndex: 3,
              status: o.type === 'ride' ? 'completed' : 'delivered',
            };
          }
          return { ...o, stepIndex: nextStep };
        })
      );
    }, 9000);

    return () => clearInterval(timer);
  }, [orders]);

  const activeOrdersCount = useMemo(
    () => orders.filter((o) => o.status === 'active').length,
    [orders]
  );

  const navigateTo = useCallback((tab, options = {}) => {
    setActiveTab(tab);
    if (options.category) setSelectedCategory(options.category);
    if (options.promo && !promoCode) setPromoCode(options.promo);
    if (options.pickupId || options.dropId) {
      setRideRoute((prev) => ({
        pickupId: options.pickupId || prev.pickupId,
        dropId: options.dropId || prev.dropId,
      }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [promoCode]);

  const value = {
    activeTab,
    setActiveTab,
    navigateTo,
    cart,
    cartItems,
    cartCount,
    cartSubtotal,
    cartSavings,
    deliveryFee,
    handlingFee,
    freeDeliveryThreshold,
    promoCode,
    activePromo,
    promoDiscount,
    tip,
    setTip,
    cartTotal,
    selectedPayment,
    setSelectedPayment,
    addToCart,
    decrementCart,
    clearCart,
    applyPromo,
    removePromo,
    placeBasketOrder,
    addresses,
    activeAddress,
    activeAddressId,
    setActiveAddressId,
    addAddress,
    walletBalance,
    topUpWallet,
    orders,
    activeOrdersCount,
    createRideOrder,
    createParcelOrder,
    updateOrderStatus,
    rateOrder,
    profile,
    setProfile,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    rideRoute,
    setRideRoute,
    isCartOpen,
    setIsCartOpen,
    isLocationOpen,
    setIsLocationOpen,
    activeProduct,
    setActiveProduct,
    toasts,
    showToast,
    canInstallApp: Boolean(deferredInstallPrompt),
    triggerInstallApp,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
