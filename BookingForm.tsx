"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Mail, User, Sparkles } from "lucide-react";

const services = [
  "General Dentistry",
  "Cosmetic Surgery",
  "Orthodontics",
  "Teeth Whitening"
];

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  }

  return (
    <section id="booking" className="bg-background-subtle">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_minmax(0,1fr)] lg:items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Book Your Visit
            </h2>
            <p className="max-w-xl text-sm text-slate-600 sm:text-base">
              Tell us a bit about yourself and the service you&apos;re
              interested in. Our team will follow up shortly to confirm your
              appointment time.
            </p>

            <div className="mt-4 grid gap-4 text-xs text-slate-600 sm:text-sm sm:grid-cols-3">
              <div className="card-surface flex flex-col gap-1.5 p-4">
                <span className="text-xs font-semibold text-slate-900">
                  Flexible hours
                </span>
                <span>Early morning, evening, and weekend availability.</span>
              </div>
              <div className="card-surface flex flex-col gap-1.5 p-4">
                <span className="text-xs font-semibold text-slate-900">
                  Emergency care
                </span>
                <span>Same-day appointments for urgent concerns.</span>
              </div>
              <div className="card-surface flex flex-col gap-1.5 p-4">
                <span className="text-xs font-semibold text-slate-900">
                  Insurance friendly
                </span>
                <span>We work with most major insurance providers.</span>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="card-surface p-5 sm:p-6"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5 text-sm">
                  <label
                    htmlFor="name"
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-700"
                  >
                    <User className="h-3.5 w-3.5 text-primary" />
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none ring-primary/10 placeholder:text-slate-400 focus:border-primary focus:ring-2 sm:text-sm"
                  />
                </div>
                <div className="space-y-1.5 text-sm">
                  <label
                    htmlFor="email"
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-700"
                  >
                    <Mail className="h-3.5 w-3.5 text-primary" />
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none ring-primary/10 placeholder:text-slate-400 focus:border-primary focus:ring-2 sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5 text-sm">
                  <label
                    htmlFor="date"
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-700"
                  >
                    <CalendarDays className="h-3.5 w-3.5 text-primary" />
                    Preferred Date
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none ring-primary/10 placeholder:text-slate-400 focus:border-primary focus:ring-2 sm:text-sm"
                  />
                </div>
                <div className="space-y-1.5 text-sm">
                  <label
                    htmlFor="service"
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-700"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none ring-primary/10 placeholder:text-slate-400 focus:border-primary focus:ring-2 sm:text-sm"
                  >
                    <option value="">Select a service</option>
                    {services.map(service => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5 text-sm">
                <label
                  htmlFor="notes"
                  className="text-xs font-medium text-slate-700"
                >
                  Notes (optional)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  placeholder="Share any concerns, pain areas, or previous treatments."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none ring-primary/10 placeholder:text-slate-400 focus:border-primary focus:ring-2 sm:text-sm"
                />
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-soft-card hover:bg-primary-dark"
                >
                  Request Appointment
                </button>
                <p className="text-xs text-slate-500">
                  We typically respond within one business day to confirm your
                  time.
                </p>
              </div>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs text-emerald-700"
                >
                  Thank you! We&apos;ve received your request and will reach out
                  shortly to confirm your appointment.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

