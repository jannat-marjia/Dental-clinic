import Link from "next/link";
import { Phone, CalendarDays } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-light text-primary-dark font-semibold">
            SB
          </span>
          <div className="flex flex-col">
            <span className="text-base font-semibold tracking-tight">
              SmileBright Dental
            </span>
            <span className="text-xs text-slate-500">
              Caring for your smile
            </span>
          </div>
        </div>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link href="#services" className="hover:text-primary-dark">
            Services
          </Link>
          <Link href="#doctors" className="hover:text-primary-dark">
            Our Doctors
          </Link>
          <Link href="#booking" className="hover:text-primary-dark">
            Book Appointment
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="tel:+1234567890"
            className="hidden items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-primary hover:text-primary md:flex"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>(123) 456-7890</span>
          </a>
          <Link
            href="#booking"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark"
          >
            <CalendarDays className="h-3.5 w-3.5" />
            <span>Book Now</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

