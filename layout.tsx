import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmileBright Dental Clinic",
  description: "Modern, family-friendly dental care in your city."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-slate-900">
        {children}
      </body>
    </html>
  );
}

