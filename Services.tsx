"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Smile,
  AlignVerticalDistributeStart,
  SunMedium
} from "lucide-react";

const services = [
  {
    name: "General Dentistry",
    description:
      "Routine checkups, cleanings, fillings, and preventive care tailored for the whole family.",
    icon: Sparkles
  },
  {
    name: "Cosmetic Surgery",
    description:
      "From veneers to full smile makeovers, achieve a natural, confident look you will love.",
    icon: Smile
  },
  {
    name: "Orthodontics",
    description:
      "Clear aligners and traditional braces designed to gently move your teeth into perfect alignment.",
    icon: AlignVerticalDistributeStart
  },
  {
    name: "Teeth Whitening",
    description:
      "Safe, professional-grade whitening treatments that noticeably brighten your smile in one visit.",
    icon: SunMedium
  }
];

export function Services() {
  return (
    <section id="services" className="bg-background-subtle">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 text-center sm:mb-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Comprehensive Dental Services
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
            Whether you need a routine cleaning or a complete smile
            transformation, our team offers personalized care for every stage of
            life.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="card-surface flex flex-col gap-3 p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary-dark">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                  {service.name}
                </h3>
                <p className="text-xs text-slate-600 sm:text-sm">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

