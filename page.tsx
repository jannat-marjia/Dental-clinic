import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { DoctorProfiles } from "@/components/DoctorProfiles";
import { BookingForm } from "@/components/BookingForm";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <DoctorProfiles />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}

