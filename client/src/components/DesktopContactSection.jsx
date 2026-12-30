import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const TOPICS = [
  'General Support',
  'Bulk / Business Delivery',
  'Home & Office Shifting',
  'Partner / Driver Onboarding',
  'Billing & GST Invoice',
];

export default function DesktopContactSection() {
  const { showToast } = useApp();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    topic: TOPICS[0],
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (!form.name.trim()) {
      showToast('Please enter your name.', 'error');
      return;
    }
    if (cleanPhone.length < 10) {
      showToast('Please enter a valid 10-digit mobile number.', 'error');
      return;
    }
    if (!form.message.trim()) {
      showToast('Please write a short message.', 'error');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      showToast('Message sent! Our team will contact you shortly.', 'success');
    }, 850);
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({
      name: '',
      phone: '',
      email: '',
      topic: TOPICS[0],
      message: '',
    });
  };

  return (
    <section
      id="contact-ridebasket"
      aria-labelledby="contact-heading"
      className="border-t border-slate-200/80 pt-16 pb-12"
    >
      <div className="grid grid-cols-12 items-start gap-14">
        {/* Left Open Editorial Info Column */}
        <div className="col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF5613]">
            <span className="h-1.5 w-6 rounded-full bg-[#FF5613]" />
            Get in Touch
          </div>

          <h2
            id="contact-heading"
            className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 xl:text-4xl"
          >
            Need help or a{' '}
            <span className="text-[#FF5613]">custom delivery quote?</span>
          </h2>

          <p className="text-[15px] leading-relaxed text-slate-600">
            Whether you are planning a home move, looking for daily D2C parcel pickups, or
            need help with an active booking — drop us a message and our support desk will
            reach out quickly.
          </p>

          {/* Clean Hairline Contact Details (No Card Boxes) */}
          <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
            <a
              href="tel:+9118001234567"
              className="group flex items-center gap-4 py-4 transition-colors hover:text-[#FF5613]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-[#FF5613] transition-colors group-hover:bg-[#FF5613] group-hover:text-white">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Helpline
                </div>
                <div className="text-sm font-extrabold text-slate-900 group-hover:text-[#FF5613]">
                  +91 1800 123 4567
                </div>
              </div>
            </a>

            <a
              href="mailto:support@ridebasket.in"
              className="group flex items-center gap-4 py-4 transition-colors hover:text-[#FF5613]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-[#FF5613] transition-colors group-hover:bg-[#FF5613] group-hover:text-white">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Email Support
                </div>
                <div className="text-sm font-extrabold text-slate-900 group-hover:text-[#FF5613]">
                  support@ridebasket.in
                </div>
              </div>
            </a>

            <div className="flex items-center gap-4 py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Support Hours
                </div>
                <div className="text-sm font-extrabold text-slate-900">
                  24×7 Live Dispatch &amp; Callback
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Your details are safe and used only to respond to your inquiry.</span>
          </div>
        </div>

        {/* Right Clean Form Panel */}
        <div className="col-span-7">
          {submitted ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-emerald-200 bg-emerald-50/70 px-10 py-14 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-white shadow-[0_12px_28px_rgba(5,150,105,0.28)]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-950">
                Thanks, {form.name.split(' ')[0]}! We got your message.
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                Our RideBasket team will reach out to{' '}
                <strong className="font-bold text-slate-900">+91 {form.phone}</strong> regarding{' '}
                <strong className="font-bold text-slate-900">{form.topic}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#110e0c] px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#FF5613]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-[0_16px_45px_rgba(15,23,42,0.05)] xl:p-10"
            >
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-[#FF5613]">
                  <MessageSquare className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-slate-950">
                    Send us a message
                  </h3>
                  <p className="text-xs font-medium text-slate-500">
                    Average response time: under 15 minutes
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="rb-contact-name"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Full Name <span className="text-[#FF5613]">*</span>
                  </label>
                  <input
                    id="rb-contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Enter your name"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-[#FF5613] focus:bg-white focus:ring-3 focus:ring-orange-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="rb-contact-phone"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Mobile Number <span className="text-[#FF5613]">*</span>
                  </label>
                  <div className="flex h-12 items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 transition-all focus-within:border-[#FF5613] focus-within:bg-white focus-within:ring-3 focus-within:ring-orange-100">
                    <span className="border-r border-slate-200 px-3 text-xs font-extrabold text-slate-600">
                      +91
                    </span>
                    <input
                      id="rb-contact-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                        }))
                      }
                      placeholder="98765 43210"
                      className="h-full w-full bg-transparent px-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="rb-contact-email"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="rb-contact-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-[#FF5613] focus:bg-white focus:ring-3 focus:ring-orange-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="rb-contact-topic"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="rb-contact-topic"
                    value={form.topic}
                    onChange={handleChange('topic')}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm font-semibold text-slate-800 outline-none transition-all focus:border-[#FF5613] focus:bg-white focus:ring-3 focus:ring-orange-100"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rb-contact-message"
                  className="block text-xs font-bold text-slate-700"
                >
                  Message / Delivery Details <span className="text-[#FF5613]">*</span>
                </label>
                <textarea
                  id="rb-contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell us your pickup/drop area, item type, weight, or question..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-[#FF5613] focus:bg-white focus:ring-3 focus:ring-orange-100"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <p className="text-xs font-medium text-slate-400">
                  Fields marked with <span className="text-[#FF5613]">*</span> are required
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="tap-scale inline-flex items-center gap-2 rounded-2xl bg-[#FF5613] px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(255,86,19,0.28)] transition-all hover:bg-[#ea4508] disabled:cursor-not-allowed disabled:opacity-75"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
