import React from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToastStack() {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed right-4 bottom-[calc(5.2rem+env(safe-area-inset-bottom,0px))] left-4 z-[60] flex flex-col items-center gap-2 lg:bottom-6 lg:left-auto lg:right-6 lg:items-end">
      {toasts.map((toast) => {
        const Icon =
          toast.tone === 'error'
            ? AlertCircle
            : toast.tone === 'info'
            ? Info
            : CheckCircle2;
        const colors =
          toast.tone === 'error'
            ? 'bg-rose-600 text-white shadow-rose-950/20'
            : toast.tone === 'info'
            ? 'bg-[#141211] text-white shadow-black/25'
            : 'bg-emerald-600 text-white shadow-emerald-950/20';

        return (
          <div
            key={toast.id}
            className={`animate-pop-in flex max-w-sm items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold shadow-xl ${colors}`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}
