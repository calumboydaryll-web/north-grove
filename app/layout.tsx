import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FloatingMessenger from "@/components/FloatingMessenger";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "North Grove at Pristina Town | Premier Township in Cebu City",
  description:
    "Discover North Grove at Pristina Town — a master-planned luxury township in Brgy. Bacayan, Cebu City. Studio and 1-bedroom residences with world-class amenities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-dark-primary text-text-dark antialiased">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingMessenger />
        <Analytics />
      </body>
    </html>
  );
}
