import React, { useMemo, useState } from 'react';
import { CheckCircle2, Phone, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'parcel', label: 'Parcels' },
  { id: 'truck', label: 'Trucks' },
];

const STEPS = ['Partner Assigned', 'Picked Up', 'On the Way', 'Delivered'];

function formatTimeAgo(ts) {
  const m = Math.max(0, Math.round((Date.now() - ts) / 60000));
  if (m < 1) return 'Just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
}

export default function OrdersView() {
  const { orders, rateOrder, openBooking } = useApp();
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return orders;
    if (filter === 'active') return orders.filter((o) => o.status === 'active');
    return orders.filter((o) => o.type === filter);
  }, [orders, filter]);

  return (
    <div className="mx-auto max-w-4xl space-y-4 px-4 pt-4 pb-8 lg:px-6 lg:pt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="hidden lg:block">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Parcel &amp; Truck Orders
          </h1>
          <p className="text-sm text-slate-500">Live OTP-verified delivery tracking</p>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`tap-scale shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold ${
                filter === f.id
                  ? 'border-[#FF5613] bg-[#FF5613] text-white'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <img
            src="/onboarding-logistics.jpg"
            alt=""
            className="mx-auto h-36 w-auto object-contain mix-blend-multiply"
          />
          <h3 className="mt-2 text-lg font-extrabold text-slate-900">No deliveries yet</h3>
          <p className="mt-1 text-sm text-slate-500">
            Send a parcel or book a mini-truck to track it live here.
          </p>
          <button
            type="button"
            onClick={() => openBooking({ vehicleId: 'bike', mode: 'parcel' })}
            className="mt-4 rounded-xl bg-[#FF5613] px-5 py-2.5 text-xs font-extrabold text-white"
          >
            Send First Parcel
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => {
            const isActive = order.status === 'active';
            const stepIdx = order.stepIndex ?? (isActive ? 0 : 3);
            return (
              <div
                key={order.id}
                className={`rounded-3xl border bg-white p-4 shadow-xs sm:p-5 ${
                  isActive ? 'border-orange-300 ring-2 ring-orange-500/10' : 'border-slate-200/80'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f6f7f9] p-1">
                      <img
                        src={order.vehicleImage || '/veh-bike.jpg'}
                        alt={order.vehicleName}
                        className="h-full w-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-sm font-extrabold text-slate-900 sm:text-base">
                          {order.title}
                        </h3>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                            isActive
                              ? 'bg-orange-100 text-[#FF5613]'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {order.pickupText} → {order.dropText}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-slate-400">
                        {order.id} · {order.vehicleName} · {formatTimeAgo(order.createdAt)} · {order.payment}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <div className="text-base font-extrabold text-slate-900">₹{order.total}</div>
                    {order.otp && isActive && (
                      <div className="mt-1 rounded-lg bg-[#110e0c] px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#FF5613]">
                        OTP {order.otp}
                      </div>
                    )}
                  </div>
                </div>

                {isActive && (
                  <div className="mt-4 rounded-2xl bg-orange-50/70 p-3.5">
                    <div className="grid grid-cols-4 gap-2">
                      {STEPS.map((label, idx) => (
                        <div key={label} className="space-y-1.5 text-center">
                          <div
                            className={`h-1.5 rounded-full ${
                              stepIdx >= idx ? 'bg-[#FF5613]' : 'bg-orange-200'
                            }`}
                          />
                          <div
                            className={`text-[10px] leading-tight ${
                              stepIdx >= idx ? 'font-extrabold text-slate-900' : 'text-slate-400'
                            }`}
                          >
                            {label}
                          </div>
                        </div>
                      ))}
                    </div>
                    {order.driver && (
                      <div className="mt-3 flex items-center justify-between border-t border-orange-200/70 pt-2.5 text-xs">
                        <div>
                          <span className="font-extrabold text-slate-900">{order.driver.name}</span>
                          <span className="ml-2 font-mono text-[11px] text-slate-500">
                            {order.driver.plate}
                          </span>
                        </div>
                        <a
                          href={`tel:${order.driver.phone || '+919845022109'}`}
                          className="inline-flex items-center gap-1 rounded-full bg-[#FF5613] px-3 py-1 font-bold text-white"
                        >
                          <Phone className="h-3 w-3" /> Call
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3">
                  {!isActive ? (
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
                        >
                          <Star
                            className={`h-4 w-4 ${
                              (order.userRating || 0) >= star
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5613]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Live tracking active
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        vehicleId: order.vehicleId || 'bike',
                        mode: order.type,
                        dropText: order.dropText,
                      })
                    }
                    className="rounded-xl border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-extrabold text-[#FF5613]"
                  >
                    Book again
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
