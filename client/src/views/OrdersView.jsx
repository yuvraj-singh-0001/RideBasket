import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Package,
  Phone,
  RotateCcw,
  Search,
  Star,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const FILTERS = [
  { id: 'all', label: 'All Orders' },
  { id: 'active', label: 'Active Live' },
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
  const [query, setQuery] = useState('');

  const stats = useMemo(() => {
    const active = orders.filter((o) => o.status === 'active').length;
    const completed = orders.filter((o) => o.status !== 'active').length;
    const spent = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    return { total: orders.length, active, completed, spent };
  }, [orders]);

  const filterCounts = useMemo(
    () => ({
      all: orders.length,
      active: orders.filter((o) => o.status === 'active').length,
      parcel: orders.filter((o) => o.type === 'parcel').length,
      truck: orders.filter((o) => o.type === 'truck').length,
    }),
    [orders]
  );

  const filtered = useMemo(() => {
    let list = orders;
    if (filter === 'active') list = list.filter((o) => o.status === 'active');
    else if (filter !== 'all') list = list.filter((o) => o.type === filter);

    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((o) =>
      [o.id, o.title, o.vehicleName, o.pickupText, o.dropText, o.payment]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q))
    );
  }, [orders, filter, query]);

  const activeOrders = useMemo(
    () => filtered.filter((o) => o.status === 'active'),
    [filtered]
  );

  return (
    <>
      {/* ================= MOBILE ORDERS VIEW (< lg) — 100% LOCKED ================= */}
      <div className="mx-auto max-w-4xl space-y-4 px-4 pt-4 pb-8 lg:hidden">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
                {f.id === 'all' ? 'All' : f.id === 'active' ? 'Active' : f.label}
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
                    <div className="flex min-w-0 items-start gap-3">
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

      {/* ================= DESKTOP ORDERS DASHBOARD & LIST (>= lg) ================= */}
      <div className="mx-auto hidden max-w-7xl space-y-8 px-6 pt-10 pb-14 lg:block">
        {/* Top Title + Primary Action */}
        <div className="flex items-end justify-between gap-6 border-b border-slate-200/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5613]">
              <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
              Order History &amp; Tracking
            </div>
            <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-950 xl:text-4xl">
              Parcel &amp; Truck Orders
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Track live OTP-verified deliveries, rate partners, and rebook past routes in one click.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openBooking({ vehicleId: 'bike', mode: 'parcel' })}
            className="tap-scale inline-flex items-center gap-2 rounded-2xl bg-[#FF5613] px-6 py-3 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(255,86,19,0.28)] transition-colors hover:bg-[#ea4508]"
          >
            <span>New Delivery</span>
            <ArrowRight className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Clean Summary Metrics Strip */}
        <div className="grid grid-cols-4 gap-5">
          {[
            { label: 'Total Deliveries', value: stats.total, icon: Package, tone: 'text-slate-950' },
            { label: 'Active Live', value: stats.active, icon: Truck, tone: 'text-[#FF5613]' },
            { label: 'Completed', value: stats.completed, icon: CheckCircle2, tone: 'text-emerald-600' },
            { label: 'Total Spent', value: `₹${stats.spent.toLocaleString('en-IN')}`, icon: Star, tone: 'text-slate-950' },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-[0_6px_20px_rgba(15,23,42,0.03)]"
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {m.label}
                  </div>
                  <div className={`mt-1 text-2xl font-extrabold tracking-tight ${m.tone}`}>
                    {m.value}
                  </div>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-50 text-slate-500">
                  <Icon className={`h-5 w-5 ${m.tone}`} />
                </span>
              </div>
            );
          })}
        </div>

        {/* Live Active Orders Spotlight (if any) */}
        {activeOrders.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#FF5613]">
              Live Now ({activeOrders.length})
            </h2>
            {activeOrders.map((order) => {
              const stepIdx = order.stepIndex ?? 0;
              return (
                <div
                  key={order.id}
                  className="rounded-[2rem] border border-orange-300 bg-gradient-to-r from-[#fff8f4] to-white p-6 shadow-[0_14px_38px_rgba(255,86,19,0.08)]"
                >
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-xs ring-1 ring-orange-100">
                        <img
                          src={order.vehicleImage || '/veh-bike.jpg'}
                          alt={order.vehicleName}
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5613] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white">
                            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white" />
                            Live
                          </span>
                          <h3 className="truncate text-lg font-extrabold text-slate-950">
                            {order.title}
                          </h3>
                          <span className="font-mono text-xs font-bold text-slate-400">
                            {order.id}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-sm font-medium text-slate-600">
                          {order.pickupText} <span className="text-[#FF5613]">→</span> {order.dropText}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      {order.otp && (
                        <div className="rounded-xl bg-[#110e0c] px-4 py-2 text-center">
                          <div className="text-[9px] font-bold uppercase tracking-widest text-white/60">
                            Pickup OTP
                          </div>
                          <div className="font-mono text-base font-extrabold tracking-widest text-[#FF5613]">
                            {order.otp}
                          </div>
                        </div>
                      )}
                      {order.driver && (
                        <a
                          href={`tel:${order.driver.phone || '+919845022109'}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#FF5613] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#ea4508]"
                        >
                          <Phone className="h-4 w-4" />
                          <span>{order.driver.name}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Horizontal 4-Stage Progress Bar */}
                  <div className="mt-5 grid grid-cols-4 gap-4 border-t border-orange-200/60 pt-4">
                    {STEPS.map((label, idx) => (
                      <div key={label} className="space-y-1.5">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            stepIdx >= idx ? 'bg-[#FF5613]' : 'bg-orange-200/70'
                          }`}
                        />
                        <div
                          className={`text-xs ${
                            stepIdx >= idx ? 'font-extrabold text-slate-900' : 'font-medium text-slate-400'
                          }`}
                        >
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* Filter Pills + Live Search Bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`tap-scale inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition-all ${
                  filter === f.id
                    ? 'bg-[#110e0c] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                }`}
              >
                <span>{f.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    filter === f.id
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {filterCounts[f.id]}
                </span>
              </button>
            ))}
          </div>

          <div className="flex h-11 w-full max-w-xs items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 focus-within:border-[#FF5613] focus-within:ring-3 focus-within:ring-orange-100">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ID, route or vehicle..."
              className="h-full w-full bg-transparent text-xs font-semibold text-slate-900 placeholder:text-slate-400 outline-none"
            />
          </div>
        </div>

        {/* Clean Wide Hairline Order Table / List */}
        {filtered.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white px-8 py-16 text-center">
            <Package className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-3 text-lg font-extrabold text-slate-900">
              No matching deliveries found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your filter or start a new delivery via the RideBasket app.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#110e0c] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#FF5613]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_10px_34px_rgba(15,23,42,0.03)]">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  <th className="py-4 pl-7 pr-4">Order &amp; Item</th>
                  <th className="px-4 py-4">Route (Pickup → Drop)</th>
                  <th className="px-4 py-4">Vehicle</th>
                  <th className="px-4 py-4">Time &amp; Pay</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Fare</th>
                  <th className="px-4 py-4">Rating</th>
                  <th className="py-4 pl-4 pr-7 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((order) => {
                  const isActive = order.status === 'active';
                  return (
                    <tr
                      key={order.id}
                      className="transition-colors hover:bg-orange-50/35"
                    >
                      <td className="py-4.5 pl-7 pr-4">
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-12 w-14 shrink-0 items-center justify-center rounded-xl bg-[#f6f7f9] p-1.5">
                            <img
                              src={order.vehicleImage || '/veh-bike.jpg'}
                              alt={order.vehicleName}
                              className="h-full w-full object-contain mix-blend-multiply"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate font-extrabold text-slate-950">
                              {order.title}
                            </div>
                            <div className="font-mono text-[11px] font-bold text-slate-400">
                              {order.id}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="max-w-[260px] px-4 py-4.5">
                        <div className="truncate text-xs font-semibold text-slate-800">
                          {order.pickupText}
                        </div>
                        <div className="mt-0.5 truncate text-xs font-medium text-slate-500">
                          <span className="font-bold text-[#FF5613]">→</span> {order.dropText}
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-4 py-4.5 text-xs font-bold text-slate-700">
                        {order.vehicleName}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4.5">
                        <div className="text-xs font-bold text-slate-700">
                          {formatTimeAgo(order.createdAt)}
                        </div>
                        <div className="text-[11px] font-medium text-slate-400">
                          {order.payment}
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-4 py-4.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-extrabold uppercase ${
                            isActive
                              ? 'bg-orange-100 text-[#c23306]'
                              : order.status === 'delivered'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5613] animate-pulse" />
                          )}
                          {order.status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-4.5 text-base font-extrabold text-slate-950">
                        ₹{order.total}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4.5">
                        {!isActive ? (
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => rateOrder(order.id, star)}
                                className="tap-scale p-0.5"
                                aria-label={`Rate ${star} stars`}
                              >
                                <Star
                                  className={`h-3.5 w-3.5 ${
                                    (order.userRating || 0) >= star
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-slate-300 hover:text-amber-300'
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs font-bold text-[#FF5613]">In transit</span>
                        )}
                      </td>

                      <td className="whitespace-nowrap py-4.5 pl-4 pr-7 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            openBooking({
                              vehicleId: order.vehicleId || 'bike',
                              mode: order.type,
                              dropText: order.dropText,
                            })
                          }
                          className="tap-scale inline-flex items-center gap-1 rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-extrabold text-[#c23306] transition-colors hover:border-[#FF5613] hover:bg-[#FF5613] hover:text-white"
                        >
                          Book again
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
