"use client";

import { motion } from "framer-motion";
import { Stethoscope, GraduationCap } from "lucide-react";

const doctors = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Lead Cosmetic Dentist",
    bio: "Specializes in minimally invasive cosmetic treatments and full smile makeovers.",
    experience: "12+ years experience"
  },
  {
    name: "Dr. David Chen",
    role: "Orthodontic Specialist",
    bio: "Expert in clear aligners and comprehensive orthodontic care for all ages.",
    experience: "10+ years experience"
  },
  {
    name: "Dr. Aisha Khan",
    role: "Family & Pediatric Dentist",
    bio: "Gentle, reassuring care focused on building healthy habits from an early age.",
    experience: "8+ years experience"
  }
];

export function DoctorProfiles() {
  return (
    <section id="doctors" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 text-center sm:mb-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Meet Our Dentists
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
            A skilled, compassionate team dedicated to providing precise,
            comfortable care on every visit.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {doctors.map((doctor, index) => (
            <motion.article
              key={doctor.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              className="card-surface flex flex-col gap-4 p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-primary">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                    {doctor.name}
                  </h3>
                  <p className="text-xs font-medium text-primary-dark sm:text-sm">
                    {doctor.role}
                  </p>
                </div>
              </div>

              <p className="flex-1 text-xs text-slate-600 sm:text-sm">
                {doctor.bio}
              </p>

              <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                <GraduationCap className="h-4 w-4 text-primary" />
                <span>{doctor.experience}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

