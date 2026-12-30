import React, { useMemo, useState } from 'react';
import {
  Bike,
  CheckCircle2,
  Package,
  RotateCcw,
  ShoppingBasket,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'basket', label: 'Basket' },
  { id: 'ride', label: 'Rides' },
  { id: 'parcel', label: 'Parcels' },
];

const TIMELINE_LABELS = {
  basket: ['Confirmed', 'Packing', 'Out for delivery', 'Delivered'],
  ride: ['Assigned', 'Arriving', 'On trip', 'Completed'],
  parcel: ['Scheduled', 'Picked up', 'In transit', 'Delivered'],
};

function formatTimeAgo(ts) {
  const diffMin = Math.max(0, Math.round((Date.now() - ts) / 60000));
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const hrs = Math.round(diffMin / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return `${days}d ago`;
}

export default function OrdersView() {
  const { orders, rateOrder, addToCart, setIsCartOpen, showToast, navigateTo } = useApp();
  const [filter, setFilter] = useState('all');

  const filteredOrders = useMemo(() => {
    if (filter === 'all') return orders;
    if (filter === 'active') return orders.filter((o) => o.status === 'active');
    return orders.filter((o) => o.type === filter);
  }, [orders, filter]);

  const handleReorder = (order) => {
    if (!order.items?.length) return;
    order.items.forEach((item) => {
      for (let i = 0; i < item.qty; i += 1) {
        addToCart(item.id);
      }
    });
    showToast('Items added back to your basket!');
    setIsCartOpen(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-3 pb-8 lg:px-6 lg:pt-8">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:mb-6">
        <div className="hidden lg:block">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Activity &amp; Orders
          </h1>
          <p className="text-sm text-slate-500">
            Live tracking for groceries, rides, and parcel deliveries
          </p>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {FILTER_TABS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`tap-scale shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition-all ${
                  isActive
                    ? 'border-[#FF5613] bg-[#FF5613] text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <span className="text-5xl">🧾</span>
          <h3 className="mt-4 text-lg font-extrabold text-slate-900">No activity here yet</h3>
          <p className="mt-1 max-w-xs text-sm text-slate-500">
            Book a ride, send a parcel, or order fresh groceries to see live updates here.
          </p>
          <div className="mt-5 flex gap-2.5">
            <button
              type="button"
              onClick={() => navigateTo('basket')}
              className="rounded-xl bg-[#FF5613] px-4 py-2 text-xs font-bold text-white"
            >
              Order Basket
            </button>
            <button
              type="button"
              onClick={() => navigateTo('rides')}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700"
            >
              Book Ride
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const isActive = order.status === 'active';
            const isCancelled = order.status === 'cancelled';
            const steps = TIMELINE_LABELS[order.type] || TIMELINE_LABELS.basket;
            const currentStep = order.stepIndex ?? (isActive ? 0 : 3);
            const Icon =
              order.type === 'ride' ? Bike : order.type === 'parcel' ? Package : ShoppingBasket;

            return (
              <div
                key={order.id}
                className={`rounded-3xl border bg-white p-4 shadow-xs transition-all sm:p-5 ${
                  isActive ? 'border-orange-300 ring-2 ring-orange-500/10' : 'border-slate-200/80'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                        order.type === 'ride'
                          ? 'bg-slate-900 text-white'
                          : order.type === 'parcel'
                          ? 'bg-teal-700 text-white'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                          {order.title}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${
                            isActive
                              ? 'bg-orange-100 text-orange-800'
                              : isCancelled
                              ? 'bg-rose-100 text-rose-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
                          )}
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-slate-500">
                        {order.subtitle}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-slate-400">
                        {order.id} · {formatTimeAgo(order.createdAt)} · {order.payment}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-base font-extrabold text-slate-900 sm:text-lg">
                      ₹{order.total}
                    </div>
                    {order.otp && isActive && (
                      <div className="mt-1 rounded-lg bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-extrabold text-orange-300">
                        OTP {order.otp}
                      </div>
                    )}
                  </div>
                </div>

                {/* Items summary for Basket orders */}
                {order.items?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {order.items.map((item) => (
                      <span
                        key={item.id}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-100 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        <span>{item.emoji}</span>
                        <span>
                          {item.qty}× {item.name}
                        </span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Progress Timeline when active */}
                {isActive && (
                  <div className="mt-4 rounded-2xl bg-orange-50/70 p-3.5">
                    <div className="grid grid-cols-4 gap-2">
                      {steps.map((label, idx) => {
                        const done = currentStep >= idx;
                        return (
                          <div key={label} className="space-y-1.5 text-center">
                            <div
                              className={`h-1.5 w-full rounded-full transition-colors ${
                                done ? 'bg-[#FF5613]' : 'bg-orange-200'
                              }`}
                            />
                            <div
                              className={`text-[10px] leading-tight ${
                                done ? 'font-extrabold text-orange-900' : 'font-medium text-orange-700/60'
                              }`}
                            >
                              {label}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Footer Actions */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  {/* Star Rating */}
                  {!isActive && !isCancelled ? (
                    <div className="flex items-center gap-1">
                      <span className="mr-1 text-[11px] font-semibold text-slate-500">
                        {order.userRating ? 'Rated:' : 'Rate:'}
                      </span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => rateOrder(order.id, star)}
                          className="tap-scale p-0.5"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            className={`h-4 w-4 ${
                              (order.userRating || 0) >= star
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300 hover:text-amber-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  ) : isActive ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Live updates every few seconds
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-slate-400">Order cancelled</span>
                  )}

                  {order.type === 'basket' && order.items?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleReorder(order)}
                      className="tap-scale inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-extrabold text-orange-800 hover:bg-orange-100"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reorder
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
