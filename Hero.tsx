"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, SmilePlus } from "lucide-react";
import Link from "next/link";

const container = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={container}
          className="flex-1 space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-light bg-primary-light/60 px-3 py-1 text-xs font-medium text-primary-dark">
            <ShieldCheck className="h-4 w-4" />
            <span>Advanced, gentle dental care</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            <span>Bringing confidence back</span>
            <br />
            <span className="text-primary">to every smile.</span>
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            At SmileBright Dental Clinic, we combine state-of-the-art
            technology with a warm, patient-first approach to keep your teeth
            healthy and your smile radiant.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#booking"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft-card hover:bg-primary-dark"
            >
              Book Appointment
            </Link>
            <button className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 hover:text-primary-dark">
              <SmilePlus className="h-4 w-4 text-primary" />
              Learn about our approach
            </button>
          </div>

          <div className="flex flex-wrap gap-6 pt-4 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Same-day emergency appointments</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Flexible evening and weekend hours</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex-1"
        >
          <div className="relative mx-auto max-w-md">
            <div className="gradient-pill absolute inset-0 -z-10 rounded-[32px] opacity-80" />
            <div className="card-surface relative overflow-hidden">
              <div className="flex h-64 items-center justify-center bg-sky-50 sm:h-80">
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-soft-card">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                  </div>
                  <p className="max-w-xs text-xs text-slate-500 sm:text-sm">
                    High-quality placeholder area for clinic photography or
                    hero imagery. Replace with your own professional visuals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

