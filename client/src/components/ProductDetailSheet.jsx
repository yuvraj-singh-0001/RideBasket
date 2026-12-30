import React from 'react';
import { Clock, Minus, Plus, ShieldCheck, Star, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductImage from './ProductImage';

export default function ProductDetailSheet() {
  const { activeProduct, setActiveProduct, cart, addToCart, decrementCart, showToast } = useApp();

  if (!activeProduct) return null;

  const qty = cart[activeProduct.id] || 0;
  const discount = Math.round(((activeProduct.mrp - activeProduct.price) / activeProduct.mrp) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div
        onClick={() => setActiveProduct(null)}
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-[2px]"
      />

      <div className="animate-sheet-up relative w-full max-w-lg overflow-hidden rounded-t-[2rem] bg-white shadow-2xl sm:animate-pop-in sm:rounded-3xl">
        <button
          type="button"
          onClick={() => setActiveProduct(null)}
          aria-label="Close product detail"
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md backdrop-blur-sm hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-60 w-full sm:h-68">
          <ProductImage product={activeProduct} className="h-full w-full" />
          {discount >= 10 && (
            <span className="absolute top-4 left-4 rounded-xl bg-[#FF5613] px-3 py-1 text-xs font-extrabold text-white shadow-sm">
              {discount}% OFF
            </span>
          )}
        </div>

        <div className="space-y-4 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="uppercase tracking-wider text-orange-700">{activeProduct.brand}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">
                <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                {activeProduct.rating}
              </span>
            </div>
            <h2 className="mt-1 text-xl font-extrabold text-slate-900">{activeProduct.name}</h2>
            <div className="mt-1 flex items-center gap-3 text-xs font-semibold text-slate-500">
              <span>{activeProduct.unit}</span>
              <span className="inline-flex items-center gap-1 text-orange-700">
                <Clock className="h-3.5 w-3.5" />
                Delivery in {activeProduct.eta}
              </span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">{activeProduct.description}</p>

          <div className="flex flex-wrap gap-1.5">
            {activeProduct.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-bold text-orange-800"
              >
                {tag}
              </span>
            ))}
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
              <ShieldCheck className="h-3 w-3 text-[#FF5613]" />
              Quality checked
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">
                  ₹{activeProduct.price}
                </span>
                {activeProduct.mrp > activeProduct.price && (
                  <span className="text-sm font-medium text-slate-400 line-through">
                    ₹{activeProduct.mrp}
                  </span>
                )}
              </div>
              <div className="text-[11px] font-semibold text-slate-500">Inclusive of all taxes</div>
            </div>

            {qty === 0 ? (
              <button
                type="button"
                onClick={() => {
                  addToCart(activeProduct.id);
                  showToast(`${activeProduct.name} added to basket`);
                }}
                className="tap-scale rounded-2xl bg-[#FF5613] px-8 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-600/25 hover:bg-[#ea4508]"
              >
                Add to Basket
              </button>
            ) : (
              <div className="flex items-center gap-3 rounded-2xl bg-[#FF5613] px-3 py-2 text-white shadow-md shadow-orange-600/20">
                <button
                  type="button"
                  onClick={() => decrementCart(activeProduct.id)}
                  className="tap-scale flex h-8 w-8 items-center justify-center rounded-xl hover:bg-[#ea4508]"
                >
                  <Minus className="h-4 w-4 stroke-[2.8]" />
                </button>
                <span className="min-w-[24px] text-center text-base font-extrabold">{qty}</span>
                <button
                  type="button"
                  onClick={() => addToCart(activeProduct.id)}
                  className="tap-scale flex h-8 w-8 items-center justify-center rounded-xl hover:bg-[#ea4508]"
                >
                  <Plus className="h-4 w-4 stroke-[2.8]" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
