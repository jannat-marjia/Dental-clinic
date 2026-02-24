import { Clock, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid gap-6 text-xs text-slate-600 sm:grid-cols-4 sm:text-sm">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-900">
              SmileBright Dental Clinic
            </p>
            <p className="max-w-xs">
              Modern, gentle dental care focused on long-term oral health and
              confident smiles.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-900">Contact</p>
            <div className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 text-primary" />
              <div className="space-y-1">
                <a href="tel:+1234567890" className="hover:text-primary-dark">
                  (123) 456-7890
                </a>
                <p>info@smilebrightclinic.com</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-900">Visit Us</p>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" />
              <p>
                123 Bright Smile Avenue
                <br />
                Suite 200
                <br />
                Your City, ST 00000
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-900">
              Business Hours
            </p>
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 text-primary" />
              <div className="space-y-1">
                <p>Mon–Thu: 8:00am – 6:00pm</p>
                <p>Friday: 8:00am – 3:00pm</p>
                <p>Sat: 9:00am – 1:00pm (by appointment)</p>
                <p className="text-xs text-slate-500">
                  Closed Sundays & public holidays
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-4 text-[11px] text-slate-400 sm:flex-row sm:text-xs">
          <p>© {new Date().getFullYear()} SmileBright Dental Clinic.</p>
          <div className="flex gap-4">
            <a href="#services" className="hover:text-primary-dark">
              Services
            </a>
            <a href="#doctors" className="hover:text-primary-dark">
              Our Team
            </a>
            <a href="#booking" className="hover:text-primary-dark">
              Book Now
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

