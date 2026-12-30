import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  Bike,
  CheckCircle2,
  Clock,
  Download,
  MapPin,
  Navigation,
  Package,
  Search,
  ShieldCheck,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, PROMO_BANNERS } from '../data/catalog';
import { CITY_LOCATIONS, calcDistanceKm } from '../data/places';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import RouteMap from '../components/RouteMap';

export default function HomeView() {
  const {
    navigateTo,
    orders,
    searchQuery,
    setSearchQuery,
    triggerInstallApp,
    activeAddress,
    showToast,
  } = useApp();

  // Desktop hero widget state
  const [heroMode, setHeroMode] = useState('ride');
  const [pickupId, setPickupId] = useState(CITY_LOCATIONS[0].id);
  const [dropId, setDropId] = useState(CITY_LOCATIONS[2].id);

  const pickup = CITY_LOCATIONS.find((l) => l.id === pickupId) || CITY_LOCATIONS[0];
  const drop = CITY_LOCATIONS.find((l) => l.id === dropId) || CITY_LOCATIONS[2];
  const estKm = calcDistanceKm(pickup, drop);
  const estBikeFare = Math.round(22 + estKm * 9);
  const estAutoFare = Math.round(35 + estKm * 13);

  const activeOrder = orders.find((o) => o.status === 'active');
  const trendingProducts = PRODUCTS.slice(0, 10);
  const essentialsProducts = PRODUCTS.filter((p) =>
    ['p5', 'p6', 'p9', 'p12', 'p15', 'p18', 'p16', 'p1'].includes(p.id)
  );

  const handleSwap = () => {
    setPickupId(dropId);
    setDropId(pickupId);
  };

  return (
    <div className="space-y-6 pb-8 lg:space-y-12 lg:pb-0">
      {/* ================= MOBILE APP HOME (< lg) ================= */}
      <div className="space-y-5 px-4 pt-3 lg:hidden">
        {/* Inline App Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.trim().length > 0) navigateTo('basket');
            }}
            placeholder='Search milk, fruits, snacks or rides...'
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm font-medium text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/10"
          />
        </div>

        {/* Live Active Order / Ride Banner */}
        {activeOrder && (
          <button
            type="button"
            onClick={() => navigateTo('orders')}
            className="tap-scale flex w-full items-center justify-between gap-3 rounded-2xl bg-slate-900 px-4 py-3.5 text-left text-white shadow-lg shadow-slate-900/15"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/20 text-lg">
                {activeOrder.type === 'ride' ? '🛵' : activeOrder.type === 'parcel' ? '📦' : '🛍️'}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-orange-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
                  Live · {activeOrder.id}
                </div>
                <p className="truncate text-sm font-bold text-white">{activeOrder.title}</p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-orange-400" />
          </button>
        )}

        {/* Native Super-App Service Tiles */}
        <section className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => navigateTo('basket')}
            className="tap-scale flex flex-col items-start justify-between rounded-2xl border border-orange-200/80 bg-gradient-to-br from-orange-50 to-teal-50 p-3 text-left shadow-sm"
          >
            <div className="flex w-full items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5613] text-white shadow-sm">
                <ShoppingBasket className="h-4.5 w-4.5" />
              </span>
              <span className="rounded-full bg-[#FF5613]/12 px-1.5 py-0.5 text-[9px] font-extrabold text-orange-800">
                10m
              </span>
            </div>
            <div className="mt-3">
              <div className="text-[13px] font-extrabold text-slate-900">Basket</div>
              <div className="text-[10px] font-medium text-slate-600">Groceries</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('rides')}
            className="tap-scale flex flex-col items-start justify-between rounded-2xl border border-slate-200/80 bg-white p-3 text-left shadow-sm"
          >
            <div className="flex w-full items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
                <Bike className="h-4.5 w-4.5" />
              </span>
              <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-800">
                2m
              </span>
            </div>
            <div className="mt-3">
              <div className="text-[13px] font-extrabold text-slate-900">Rides</div>
              <div className="text-[10px] font-medium text-slate-600">Bike · Cab</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('parcel')}
            className="tap-scale flex flex-col items-start justify-between rounded-2xl border border-slate-200/80 bg-white p-3 text-left shadow-sm"
          >
            <div className="flex w-full items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
                <Package className="h-4.5 w-4.5" />
              </span>
              <span className="rounded-full bg-teal-100 px-1.5 py-0.5 text-[9px] font-extrabold text-teal-800">
                25m
              </span>
            </div>
            <div className="mt-3">
              <div className="text-[13px] font-extrabold text-slate-900">Parcel</div>
              <div className="text-[10px] font-medium text-slate-600">Door Pickup</div>
            </div>
          </button>
        </section>

        {/* Horizontal Promo Snap Carousel */}
        <section className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1">
          {PROMO_BANNERS.map((banner) => (
            <div
              key={banner.id}
              onClick={() =>
                navigateTo(banner.targetTab, {
                  category: banner.category,
                  promo: banner.code,
                })
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && navigateTo(banner.targetTab)}
              className={`tap-scale relative w-[86%] shrink-0 snap-center overflow-hidden rounded-3xl bg-gradient-to-br ${banner.gradient} p-5 text-white shadow-md`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="max-w-[74%]">
                  <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider">
                    {banner.eyebrow}
                  </span>
                  <h2 className="mt-2 text-lg font-extrabold leading-tight">{banner.title}</h2>
                  <p className="mt-1 text-xs text-white/80 leading-relaxed">{banner.subtitle}</p>
                  <div className="mt-3 inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-slate-900">
                    {banner.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
                <span className="text-5xl drop-shadow-sm select-none">{banner.emoji}</span>
              </div>
            </div>
          ))}
        </section>

        {/* Quick Categories Row */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-extrabold text-slate-900">Shop by aisle</h2>
            <button
              type="button"
              onClick={() => navigateTo('basket', { category: 'all' })}
              className="text-xs font-bold text-orange-700"
            >
              See all
            </button>
          </div>
          <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
            {CATEGORIES.slice(1).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigateTo('basket', { category: cat.id })}
                className="tap-scale flex w-[72px] shrink-0 flex-col items-center gap-1.5"
              >
                <div
                  className={`flex h-15 w-15 items-center justify-center rounded-2xl border border-slate-200/60 bg-gradient-to-br ${cat.accent} text-2xl shadow-sm`}
                >
                  {cat.emoji}
                </div>
                <span className="text-center text-[11px] font-semibold text-slate-700 leading-tight">
                  {cat.shortName}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Horizontal Trending Picks */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 fill-amber-400 text-amber-500" />
              <h2 className="text-[15px] font-extrabold text-slate-900">10-min bestsellers</h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('basket')}
              className="text-xs font-bold text-orange-700"
            >
              Explore
            </button>
          </div>
          <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1">
            {trendingProducts.slice(0, 7).map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        </section>

        {/* Quick Ride Card Shortcut */}
        <section
          onClick={() => navigateTo('rides')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && navigateTo('rides')}
          className="tap-scale rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5613]">
                Where are you heading?
              </span>
              <h3 className="text-base font-extrabold text-slate-900">Book an instant ride</h3>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-xl">
              🛵
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-2xl bg-slate-100 px-3.5 py-2.5 text-sm font-medium text-slate-500">
            <Navigation className="h-4 w-4 text-[#FF5613]" />
            <span>Drop location · Bike from ₹29</span>
          </div>
          <div className="mt-2.5 flex gap-2 overflow-x-auto no-scrollbar">
            {['Airport T2', 'MG Road', 'Tech Park'].map((spot) => (
              <span
                key={spot}
                className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-700"
              >
                {spot}
              </span>
            ))}
          </div>
        </section>

        {/* Daily Essentials 2-Column Grid */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-extrabold text-slate-900">Daily essentials</h2>
            <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold text-orange-700">
              Free delivery ₹199+
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {essentialsProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>

      {/* ================= DESKTOP WEBSITE HOME (>= lg) ================= */}
      <div className="mx-auto hidden max-w-7xl space-y-14 px-6 pt-8 lg:block">
        {/* Hero Split Banner */}
        <section className="grid grid-cols-12 items-stretch gap-8">
          {/* Left Marketing + Interactive Widget */}
          <div className="col-span-7 flex flex-col justify-between rounded-[2rem] border border-slate-200/80 bg-white p-10 shadow-sm">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold text-orange-700">
                <Sparkles className="h-3.5 w-3.5" />
                One super-app for {activeAddress.title}
              </div>

              <h1 className="mt-5 text-5xl font-extrabold leading-[1.08] tracking-tight text-slate-950">
                Groceries in <span className="text-[#FF5613]">10 mins.</span>
                <br />
                Rides in <span className="text-slate-700">2 mins.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Skip juggling five apps. Order farm-fresh groceries, hop on a bike or AC cab,
                and send city parcels door-to-door — all from one lightning-fast platform.
              </p>
            </div>

            {/* Interactive Quick Action Switcher */}
            <div className="mt-8 rounded-3xl border border-slate-200/90 bg-slate-50/90 p-5">
              <div className="mb-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHeroMode('ride')}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                    heroMode === 'ride'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white'
                  }`}
                >
                  <Bike className="h-4 w-4" />
                  Quick Ride Fare
                </button>
                <button
                  type="button"
                  onClick={() => setHeroMode('basket')}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                    heroMode === 'basket'
                      ? 'bg-[#FF5613] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white'
                  }`}
                >
                  <ShoppingBasket className="h-4 w-4" />
                  Browse Basket
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('parcel')}
                  className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-slate-600 transition-all hover:bg-white"
                >
                  <Package className="h-4 w-4" />
                  Send Parcel
                </button>
              </div>

              {heroMode === 'ride' ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-12 items-center gap-2.5">
                    <div className="col-span-5 relative">
                      <span className="absolute top-1/2 left-3.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#FF5613]" />
                      <select
                        value={pickupId}
                        onChange={(e) => setPickupId(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-8 pr-3 text-sm font-semibold text-slate-800 focus:border-orange-500 focus:outline-none"
                      >
                        {CITY_LOCATIONS.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <button
                        type="button"
                        onClick={handleSwap}
                        title="Swap locations"
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:text-orange-700"
                      >
                        <ArrowUpDown className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="col-span-6 relative">
                      <span className="absolute top-1/2 left-3.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-slate-900" />
                      <select
                        value={dropId}
                        onChange={(e) => setDropId(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-8 pr-3 text-sm font-semibold text-slate-800 focus:border-orange-500 focus:outline-none"
                      >
                        {CITY_LOCATIONS.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
                      <span>📏 {estKm} km</span>
                      <span>🛵 Bike ~₹{estBikeFare}</span>
                      <span>🛺 Auto ~₹{estAutoFare}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('rides', { pickupId, dropId })}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#FF5613] px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-orange-600/20 transition-colors hover:bg-[#ea4508]"
                    >
                      Book Now
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2.5">
                  {CATEGORIES.slice(1, 5).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => navigateTo('basket', { category: cat.id })}
                      className="flex flex-col items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 transition-all hover:border-orange-400 hover:shadow-sm"
                    >
                      <span className="text-2xl">{cat.emoji}</span>
                      <span className="text-xs font-bold text-slate-800">{cat.shortName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Trust Stats */}
            <div className="mt-7 grid grid-cols-3 gap-6 border-t border-slate-100 pt-6">
              <div>
                <div className="text-2xl font-extrabold text-slate-900">9.4 min</div>
                <div className="text-xs font-medium text-slate-500">Avg. grocery delivery</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900">2.5 min</div>
                <div className="text-xs font-medium text-slate-500">Avg. bike pickup ETA</div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-2xl font-extrabold text-slate-900">
                  4.9 <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                </div>
                <div className="text-xs font-medium text-slate-500">120K+ city ratings</div>
              </div>
            </div>
          </div>

          {/* Right Live Visual Bento */}
          <div className="col-span-5 flex flex-col gap-5">
            <RouteMap pickup={pickup} drop={drop} vehicleEmoji="🛵" className="h-64 w-full shadow-sm" />

            <div className="grid flex-1 grid-cols-2 gap-4">
          <div
            onClick={() => navigateTo('basket', { category: 'produce', promo: 'FIRST50' })}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigateTo('basket')}
            className="flex cursor-pointer flex-col justify-between rounded-3xl bg-gradient-to-br from-[#FF5613] to-orange-700 p-5 text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
                <span className="text-3xl">🥑</span>
                <div>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold">
                    CODE: FIRST50
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold leading-tight">₹50 off first basket</h3>
                  <p className="mt-1 text-xs text-orange-100">On orders above ₹249</p>
                </div>
              </div>

              <div
                onClick={() => navigateTo('parcel')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && navigateTo('parcel')}
                className="flex cursor-pointer flex-col justify-between rounded-3xl bg-slate-900 p-5 text-white shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <span className="text-3xl">📦</span>
                <div>
                  <span className="rounded-full bg-orange-500/20 px-2.5 py-0.5 text-[10px] font-bold text-orange-300">
                    EXPRESS
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold leading-tight">Send parcels in 25m</h3>
                  <p className="mt-1 text-xs text-slate-400">Live OTP &amp; photo proof</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Order Banner on Desktop if active */}
        {activeOrder && (
          <section
            onClick={() => navigateTo('orders')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigateTo('orders')}
            className="flex cursor-pointer items-center justify-between rounded-3xl border border-orange-200 bg-orange-50/80 px-6 py-4 transition-colors hover:bg-orange-100/70"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF5613] text-2xl text-white">
                {activeOrder.type === 'ride' ? '🛵' : activeOrder.type === 'parcel' ? '📦' : '🛍️'}
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-orange-700">
                  <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                  Live Activity · {activeOrder.id}
                </div>
                <p className="text-base font-extrabold text-slate-900">{activeOrder.title}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-orange-700 shadow-sm">
              Track Live <ArrowRight className="h-4 w-4" />
            </span>
          </section>
        )}

        {/* Shop by Category */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Shop fresh aisles
              </h2>
              <p className="text-sm text-slate-500">Chilled &amp; picked right before dispatch</p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('basket', { category: 'all' })}
              className="inline-flex items-center gap-1 text-sm font-bold text-orange-700 hover:text-orange-800"
            >
              View all aisles <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-4">
            {CATEGORIES.slice(1).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigateTo('basket', { category: cat.id })}
                className="group flex flex-col items-center gap-2.5 rounded-3xl border border-slate-200/80 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.accent} text-3xl transition-transform group-hover:scale-110`}
                >
                  {cat.emoji}
                </div>
                <span className="text-center text-xs font-bold text-slate-800">{cat.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Trending Products Grid (5 cols) */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Trending near you
              </h2>
              <p className="text-sm text-slate-500">
                Most ordered groceries in {activeAddress.label} right now
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('basket')}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:border-orange-300 hover:text-orange-700"
            >
              Shop all {PRODUCTS.length} items
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-5 gap-5">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Mobile App Experience Showcase */}
        <section className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-black via-neutral-950 to-orange-950 p-10 text-white">
          <div className="grid grid-cols-12 items-center gap-10">
            <div className="col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-3.5 py-1 text-xs font-bold text-orange-300">
                <Smartphone className="h-3.5 w-3.5" />
                Native App Feel on Mobile
              </span>
              <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
                Website on laptop.
                <br />
                <span className="text-orange-400">Real app on your phone.</span>
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-slate-300">
                Open RideBasket on your mobile browser and it transforms seamlessly into a native
                app layout with a frosted bottom navigation bar, floating cart pill, swipeable
                carousels, and slide-up bottom sheets. Add it to your home screen for instant launch.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-orange-400" />
                  Bottom nav + safe-area support
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-orange-400" />
                  Slide-up checkout &amp; cart sheets
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-orange-400" />
                  Installable PWA manifest included
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-orange-400" />
                  Instant localStorage persistence
                </div>
              </div>
              <div className="flex items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={triggerInstallApp}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#FF5613] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-600/30 transition-colors hover:bg-[#ea4508]"
                >
                  <Download className="h-4 w-4" />
                  Install Web App
                </button>
                <button
                  type="button"
                  onClick={() => {
                    showToast('Resize browser below 1024px to preview the Mobile App shell!', 'info');
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Preview tip
                </button>
              </div>
            </div>

            {/* Mini Phone Frame */}
            <div className="col-span-5 flex justify-center">
              <div className="w-[260px] rounded-[2.6rem] border-[7px] border-slate-700 bg-slate-50 p-2 shadow-2xl shadow-black/50">
                <div className="mx-auto mb-2 h-4 w-20 rounded-full bg-slate-900" />
                <div className="space-y-2.5 rounded-[1.8rem] bg-slate-50 p-3 text-slate-900">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[11px] font-extrabold">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-black p-0.5">
                        <img
                          src="/mainlogo.png"
                          alt="RideBasket"
                          className="h-full w-full scale-125 object-contain"
                        />
                      </span>
                      Home · 9 min
                    </div>
                    <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[9px] font-bold text-orange-700">
                      ₹500
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-bold">
                    <div className="rounded-xl bg-[#FF5613] py-2.5 text-white">🛍 Basket</div>
                    <div className="rounded-xl bg-white py-2.5 shadow-xs">🛵 Ride</div>
                    <div className="rounded-xl bg-white py-2.5 shadow-xs">📦 Parcel</div>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-r from-[#FF5613] to-neutral-950 p-3 text-white">
                    <div className="text-[9px] font-bold opacity-80">10-MIN EXPRESS</div>
                    <div className="text-xs font-extrabold">Fresh Produce 25% OFF</div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="rounded-xl bg-white p-2 shadow-xs">
                      <div className="flex h-10 items-center justify-center rounded-lg bg-orange-50 text-xl">
                        🥑
                      </div>
                      <div className="mt-1 text-[9px] font-bold">Avocados</div>
                      <div className="text-[9px] font-extrabold text-orange-700">₹189</div>
                    </div>
                    <div className="rounded-xl bg-white p-2 shadow-xs">
                      <div className="flex h-10 items-center justify-center rounded-lg bg-sky-50 text-xl">
                        🥛
                      </div>
                      <div className="mt-1 text-[9px] font-bold">A2 Milk</div>
                      <div className="text-[9px] font-extrabold text-orange-700">₹88</div>
                    </div>
                  </div>
                  <div className="flex justify-around rounded-2xl border border-slate-200 bg-white py-2 text-[8px] font-bold text-slate-400">
                    <span className="text-[#FF5613]">Home</span>
                    <span>Basket</span>
                    <span>Rides</span>
                    <span>Parcel</span>
                    <span>Orders</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Guarantee Strip */}
        <section className="grid grid-cols-3 gap-6">
          {[
            {
              icon: Clock,
              title: '10-Minute Delivery',
              desc: 'Micro-hubs stocked fresh every hour near your neighborhood.',
            },
            {
              icon: ShieldCheck,
              title: 'OTP-Verified Captains',
              desc: 'Every ride and parcel pickup is PIN-protected with live tracking.',
            },
            {
              icon: Star,
              title: 'Transparent Pricing',
              desc: 'Zero surge surprises on groceries and upfront fares before you ride.',
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="flex items-start gap-4 rounded-3xl border border-slate-200/80 bg-white p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-[#FF5613]">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">{feat.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
