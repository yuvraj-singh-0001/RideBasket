import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const SORT_OPTIONS = [
  { id: 'popular', label: 'Popular' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'discount', label: 'Best Discount' },
];

export default function BasketView() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    applyPromo,
    promoCode,
  } = useApp();

  const [sortBy, setSortBy] = useState('popular');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'all' || p.category === selectedCategory;
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && searchMatch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      list = [...list].sort(
        (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp
      );
    }

    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-3 pb-8 lg:px-6 lg:pt-8">
      {/* Mobile Search + Sticky Category Chips */}
      <div className="space-y-3 lg:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search fresh fruits, milk, bread..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm font-medium text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-slate-400"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`tap-scale flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-all ${
                  isActive
                    ? 'border-[#FF5613] bg-[#FF5613] text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Layout: Sticky Sidebar + Wide Grid */}
      <div className="mt-4 lg:mt-0 lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28 space-y-5">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <h2 className="px-3 pb-2 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Shop Aisles
              </h2>
              <div className="space-y-1">
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  const count =
                    cat.id === 'all'
                      ? PRODUCTS.length
                      : PRODUCTS.filter((p) => p.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-orange-50 text-orange-800 shadow-xs'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="text-lg">{cat.emoji}</span>
                        <span>{cat.name}</span>
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          isActive ? 'bg-[#FF5613] text-white' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Promo Box */}
            <div className="rounded-3xl bg-gradient-to-br from-[#FF5613] to-neutral-950 p-5 text-white shadow-sm">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-100">
                <Sparkles className="h-3.5 w-3.5" />
                Save More
              </div>
              <h3 className="mt-1.5 text-lg font-extrabold">₹50 off with FIRST50</h3>
              <p className="mt-1 text-xs text-orange-100">Valid on basket orders above ₹249.</p>
              <button
                type="button"
                onClick={() => applyPromo('FIRST50')}
                className="mt-3 w-full rounded-xl bg-white py-2 text-xs font-extrabold text-orange-800 transition-colors hover:bg-orange-50"
              >
                {promoCode === 'FIRST50' ? 'Applied ✓' : 'Apply FIRST50'}
              </button>
            </div>
          </div>
        </aside>

        {/* Product Catalog Column */}
        <div className="lg:col-span-9">
          {/* Header & Sort Bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 lg:mb-6 lg:rounded-3xl lg:px-6 lg:py-4">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">{activeCategoryObj.emoji}</span>
              <div>
                <h1 className="text-base font-extrabold text-slate-900 lg:text-xl">
                  {activeCategoryObj.name}
                </h1>
                <p className="text-xs font-medium text-slate-500">
                  {filteredProducts.length} fresh items available
                  {searchQuery ? ` for "${searchQuery}"` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 focus:border-orange-500 focus:outline-none lg:text-sm"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center px-6">
              <span className="text-5xl">🔍</span>
              <h3 className="mt-4 text-lg font-extrabold text-slate-900">No items found</h3>
              <p className="mt-1 max-w-sm text-sm text-slate-500">
                Try clearing your search filter or picking a different grocery aisle.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-4 rounded-xl bg-[#FF5613] px-5 py-2.5 text-sm font-bold text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 lg:gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
