import React, { useState } from 'react';

export default function ProductImage({ product, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !product.image) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br ${product.bg || 'from-orange-50 to-teal-100'} ${className}`}
      >
        <span className="text-4xl select-none" role="img" aria-label={product.name}>
          {product.emoji}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${product.bg || 'from-slate-100 to-slate-50'} ${className}`}>
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
}
