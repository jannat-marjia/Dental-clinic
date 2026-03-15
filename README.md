   cd C:\Users\WALTON\.cursor\dental-clinic
   npm run dev



# BrightSmile Dental Clinic Website

A modern, professional dental clinic website built with **Next.js (App Router)**, **Tailwind CSS**, **lucide-react**, and **framer-motion**.

## Features

- **Modern hero section** with clear value proposition, phone number, and a primary “Book Appointment” CTA.
- **Services grid** for General Dentistry, Cosmetic Surgery, Orthodontics, and Teeth Whitening.
- **Doctor profiles** highlighting three dentists and their specialties.
- **Booking form** with Name, Email, Date, and Service selection.
- **Footer** with navigation links, contact information, and business hours.
- Fully **responsive layout** designed for mobile, tablet, and desktop.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: lucide-react
- **Animations**: framer-motion
- **Language**: TypeScript

## Getting Started

1. **Install dependencies**

```bash
cd dental-clinic
npm install
```

2. **Run the development server**

```bash
npm run dev
```

3. Open `http://localhost:3000` in your browser.

## Project Structure

- `app/layout.tsx` – Root layout and metadata.
- `app/page.tsx` – Main landing page composition.
- `app/globals.css` – Global styles and Tailwind layers.
- `components/Hero.tsx` – Hero section with CTA and image placeholder.
- `components/Services.tsx` – Services grid.
- `components/Doctors.tsx` – Doctor profiles.
- `components/BookingForm.tsx` – Appointment booking form.
- `components/Footer.tsx` – Footer with links, contact, and hours.

You can customize copy, colors, and imagery to match a real clinic’s branding.
