import React, { useState } from 'react';
import {
  ArrowRight,
  MapPin,
  Minus,
  Plus,
  ShoppingBasket,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { PROMO_CODES } from '../data/catalog';
import { useApp } from '../context/AppContext';
import ProductImage from './ProductImage';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI' },
  { id: 'card', label: 'Card' },
  { id: 'wallet', label: 'Wallet' },
  { id: 'cod', label: 'Cash' },
];

export default function CartSheet() {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    cartCount,
    cartSubtotal,
    cartSavings,
    deliveryFee,
    handlingFee,
    freeDeliveryThreshold,
    promoCode,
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
    activeAddress,
    setIsLocationOpen,
    walletBalance,
    placeBasketOrder,
    navigateTo,
  } = useApp();

  const [promoInput, setPromoInput] = useState('');

  if (!isCartOpen) return null;

  const remainingForFree = Math.max(0, freeDeliveryThreshold - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / freeDeliveryThreshold) * 100));

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    if (applyPromo(promoInput)) setPromoInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end lg:items-stretch">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
      />

      {/* Panel: Bottom sheet on mobile, Right Drawer on desktop */}
      <div className="animate-sheet-up relative flex max-h-[90dvh] w-full flex-col rounded-t-[2rem] bg-slate-50 shadow-2xl lg:animate-drawer-in lg:h-full lg:max-h-full lg:w-[440px] lg:rounded-t-none">
        {/* Mobile grab handle */}
        <div className="flex justify-center pt-2.5 lg:hidden">
          <div className="h-1.5 w-12 rounded-full bg-slate-300" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-4 lg:rounded-none rounded-t-[2rem]">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Your Basket</h2>
            <p className="text-xs font-medium text-orange-700">
              {cartCount > 0 ? `${cartCount} items · Delivery in ${activeAddress.eta}` : 'Empty cart'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {cartCount > 0 && (
              <button
                type="button"
                onClick={clearCart}
                title="Clear cart"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-50 text-[#FF5613]">
              <ShoppingBasket className="h-10 w-10" />
            </div>
            <h3 className="mt-5 text-lg font-extrabold text-slate-900">Your basket is empty</h3>
            <p className="mt-1 max-w-xs text-sm text-slate-500">
              Add fresh fruits, dairy, bakery or late-night snacks — delivered in under 10 minutes.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                navigateTo('basket');
              }}
              className="mt-6 rounded-2xl bg-[#FF5613] px-6 py-3 text-sm font-extrabold text-white shadow-md shadow-orange-600/20 hover:bg-[#ea4508]"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 pb-6">
              {/* Free delivery progress */}
              <div className="rounded-2xl border border-orange-200/80 bg-orange-50/70 p-3.5">
                <div className="flex items-center justify-between text-xs font-bold text-orange-900">
                  {remainingForFree === 0 ? (
                    <span>🎉 Yay! You unlocked FREE express delivery</span>
                  ) : (
                    <span>Add ₹{remainingForFree} more for FREE delivery</span>
                  )}
                  <span>{progressPct}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-orange-200">
                  <div
                    className="h-full rounded-full bg-[#FF5613] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3">
                    <ProductImage
                      product={item}
                      className="h-14 w-14 shrink-0 rounded-xl border border-slate-100"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate text-sm font-bold text-slate-900">{item.name}</h4>
                      <p className="text-[11px] font-medium text-slate-500">{item.unit}</p>
                      <div className="mt-0.5 flex items-center gap-1.5">
                        <span className="text-sm font-extrabold text-slate-900">
                          ₹{item.price * item.qty}
                        </span>
                        {item.mrp > item.price && (
                          <span className="text-[11px] text-slate-400 line-through">
                            ₹{item.mrp * item.qty}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1 rounded-xl bg-[#FF5613] px-1.5 py-1 text-white">
                      <button
                        type="button"
                        onClick={() => decrementCart(item.id)}
                        className="tap-scale flex h-6 w-6 items-center justify-center rounded-lg hover:bg-[#ea4508]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[18px] text-center text-xs font-bold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(item.id)}
                        className="tap-scale flex h-6 w-6 items-center justify-center rounded-lg hover:bg-[#ea4508]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="space-y-2.5 rounded-2xl border border-slate-200/80 bg-white p-3.5">
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#FF5613]" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Enter promo code"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs font-bold uppercase text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    Apply
                  </button>
                </form>

                {promoCode ? (
                  <div className="flex items-center justify-between rounded-xl bg-orange-50 px-3 py-2 text-xs font-bold text-orange-800">
                    <span>✓ {promoCode} applied</span>
                    <button
                      type="button"
                      onClick={removePromo}
                      className="text-rose-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {Object.values(PROMO_CODES).map((p) => (
                      <button
                        key={p.code}
                        type="button"
                        onClick={() => applyPromo(p.code)}
                        className="rounded-lg border border-dashed border-orange-300 bg-orange-50/50 px-2 py-1 text-[10px] font-extrabold text-orange-800 hover:bg-orange-100"
                      >
                        {p.code}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Delivery Partner Tip */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-800">
                    Tip your delivery rider
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">100% goes to them</span>
                </div>
                <div className="mt-2.5 grid grid-cols-4 gap-2">
                  {[0, 10, 20, 30].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setTip(val)}
                      className={`tap-scale rounded-xl border py-1.5 text-xs font-bold transition-all ${
                        tip === val
                          ? 'border-[#FF5613] bg-[#FF5613] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {val === 0 ? 'None' : `₹${val}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bill Details */}
              <div className="space-y-2 rounded-2xl border border-slate-200/80 bg-white p-4 text-xs">
                <h4 className="pb-1 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Bill Summary
                </h4>
                <div className="flex justify-between text-slate-600">
                  <span>Item total</span>
                  <span className="font-bold text-slate-900">₹{cartSubtotal}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Delivery fee</span>
                  <span className={deliveryFee === 0 ? 'font-bold text-[#FF5613]' : 'font-bold text-slate-900'}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Handling fee</span>
                  <span className="font-bold text-slate-900">₹{handlingFee}</span>
                </div>
                {tip > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Rider tip</span>
                    <span className="font-bold text-slate-900">₹{tip}</span>
                  </div>
                )}
                {promoDiscount > 0 && (
                  <div className="flex justify-between font-bold text-orange-700">
                    <span>Promo discount ({promoCode})</span>
                    <span>−₹{promoDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-slate-100 pt-2.5 text-sm font-extrabold text-slate-900">
                  <span>To Pay</span>
                  <span>₹{cartTotal}</span>
                </div>
                {(cartSavings + promoDiscount) > 0 && (
                  <div className="rounded-xl bg-orange-50 px-3 py-1.5 text-center text-[11px] font-bold text-orange-800">
                    You&apos;re saving ₹{cartSavings + promoDiscount} on this basket!
                  </div>
                )}
              </div>

              {/* Payment selector */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-extrabold text-slate-800">Payment method</span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Wallet: ₹{walletBalance}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {PAYMENT_METHODS.map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setSelectedPayment(pm.id)}
                      className={`tap-scale rounded-xl border py-2 text-xs font-bold transition-all ${
                        selectedPayment === pm.id
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      {pm.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Checkout Footer */}
            <div className="border-t border-slate-200 bg-white px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.06)]">
              <button
                type="button"
                onClick={() => setIsLocationOpen(true)}
                className="mb-2.5 flex w-full items-center justify-between text-left text-xs"
              >
                <span className="flex items-center gap-1.5 truncate font-semibold text-slate-700">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF5613]" />
                  <span className="truncate">
                    {activeAddress.label}: {activeAddress.title}
                  </span>
                </span>
                <span className="shrink-0 font-bold text-orange-700">Change</span>
              </button>

              <button
                type="button"
                onClick={placeBasketOrder}
                className="tap-scale flex w-full items-center justify-between rounded-2xl bg-[#FF5613] px-5 py-3.5 text-white shadow-lg shadow-orange-600/25 transition-colors hover:bg-[#ea4508]"
              >
                <div className="text-left leading-tight">
                  <div className="text-base font-extrabold">₹{cartTotal}</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-orange-100">
                    {selectedPayment.toUpperCase()} · TOTAL
                  </div>
                </div>
                <span className="flex items-center gap-1.5 text-sm font-extrabold">
                  Place Order
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
