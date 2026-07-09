import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://devanshastro.com"),
  title: {
    default: "Devansh Astro | Vedic Astrology Consultations and Courses",
    template: "%s | Devansh Astro"
  },
  description: "Premium Vedic astrology consultations, horoscope readings, relationship guidance and professional astrology courses.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Transform Your Life Through Ancient Vedic Astrology",
    description: "Book personalized astrology consultations or enroll in structured Vedic astrology courses.",
    url: "https://devanshastro.com",
    siteName: "Devansh Astro",
    images: [{ url: "/images/celestial-hero.png", width: 1200, height: 675, alt: "Gold zodiac wheel over a midnight cosmic background" }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Devansh Astro",
    description: "Premium Vedic astrology consultations and courses.",
    images: ["/images/celestial-hero.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
