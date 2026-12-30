import React from 'react';
import { Clock, Minus, Plus, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductImage from './ProductImage';

export default function ProductCard({ product, compact = false }) {
  const { cart, addToCart, decrementCart, setActiveProduct, showToast } = useApp();
  const qty = cart[product.id] || 0;
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product.id);
    if (qty === 0) {
      showToast(`${product.name} added to basket`);
    }
  };

  const handleDec = (e) => {
    e.stopPropagation();
    decrementCart(product.id);
  };

  return (
    <div
      onClick={() => setActiveProduct(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && setActiveProduct(product)}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-950/5 cursor-pointer ${
        compact ? 'w-[154px] shrink-0 snap-start' : 'w-full'
      }`}
    >
      {/* Image area */}
      <div className={`relative w-full overflow-hidden ${compact ? 'h-28' : 'h-36 sm:h-40'}`}>
        <ProductImage product={product} className="h-full w-full" />

        {discount >= 10 && (
          <span className="absolute top-2 left-2 rounded-lg bg-[#FF5613] px-2 py-0.5 text-[10px] font-bold tracking-wide text-white shadow-sm">
            {discount}% OFF
          </span>
        )}

        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/92 px-2 py-0.5 text-[10px] font-semibold text-slate-700 shadow-sm backdrop-blur-sm">
          <Clock className="h-2.5 w-2.5 text-[#FF5613]" />
          {product.eta}
        </span>
      </div>

      {/* Info area */}
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center justify-between gap-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          <span className="truncate">{product.brand}</span>
          <span className="inline-flex shrink-0 items-center gap-0.5 text-amber-600">
            <Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />
            {product.rating}
          </span>
        </div>

        <h3 className={`mt-1 line-clamp-2 font-semibold text-slate-900 leading-snug ${compact ? 'text-xs min-h-[2rem]' : 'text-[13px] sm:text-sm min-h-[2.4rem]'}`}>
          {product.name}
        </h3>

        <p className="mt-0.5 text-[11px] font-medium text-slate-500">{product.unit}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-extrabold text-slate-900">₹{product.price}</span>
            {product.mrp > product.price && (
              <span className="text-[10px] font-medium text-slate-400 line-through">₹{product.mrp}</span>
            )}
          </div>

          {qty === 0 ? (
            <button
              type="button"
              onClick={handleAdd}
              className="tap-scale rounded-xl border border-[#FF5613] bg-orange-50 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-orange-700 transition-colors hover:bg-[#FF5613] hover:text-white"
            >
              ADD
            </button>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 rounded-xl bg-[#FF5613] px-1.5 py-1 text-white shadow-sm shadow-orange-600/25"
            >
              <button
                type="button"
                aria-label={`Remove one ${product.name}`}
                onClick={handleDec}
                className="tap-scale flex h-5 w-5 items-center justify-center rounded-lg hover:bg-[#ea4508]"
              >
                <Minus className="h-3 w-3 stroke-[2.6]" />
              </button>
              <span className="min-w-[16px] text-center text-xs font-bold">{qty}</span>
              <button
                type="button"
                aria-label={`Add one ${product.name}`}
                onClick={handleAdd}
                className="tap-scale flex h-5 w-5 items-center justify-center rounded-lg hover:bg-[#ea4508]"
              >
                <Plus className="h-3 w-3 stroke-[2.6]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
