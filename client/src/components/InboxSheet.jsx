import React from 'react';
import { Bell, CheckCheck, ShieldCheck, Tag, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function InboxSheet() {
  const { isInboxOpen, setIsInboxOpen, notifications, unreadCount, markAllRead } = useApp();

  if (!isInboxOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end lg:items-stretch">
      <div
        onClick={() => setIsInboxOpen(false)}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
      />
      <div className="animate-sheet-up relative flex max-h-[82dvh] w-full flex-col rounded-t-[2rem] bg-white shadow-2xl lg:animate-drawer-in lg:h-full lg:max-h-full lg:w-[400px] lg:rounded-t-none">
        <div className="flex justify-center pt-2.5 lg:hidden">
          <div className="h-1.5 w-12 rounded-full bg-slate-300" />
        </div>

        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Inbox</h2>
            <p className="text-xs font-medium text-slate-500">
              {unreadCount > 0 ? `${unreadCount} unread updates` : 'All caught up'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1 rounded-xl bg-orange-50 px-2.5 py-1.5 text-[11px] font-bold text-[#FF5613]"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Mark read
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsInboxOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-2.5 overflow-y-auto p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {notifications.map((n) => {
            const Icon = n.tone === 'orange' ? Tag : n.tone === 'dark' ? ShieldCheck : Bell;
            return (
              <div
                key={n.id}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 ${
                  n.unread
                    ? 'border-orange-200 bg-orange-50/40'
                    : 'border-slate-100 bg-slate-50/60'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    n.tone === 'orange'
                      ? 'bg-[#FF5613] text-white'
                      : n.tone === 'dark'
                      ? 'bg-[#110e0c] text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-extrabold text-slate-900">{n.title}</h4>
                    <span className="shrink-0 text-[10px] font-medium text-slate-400">
                      {n.time}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{n.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
