import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Paradise Furnishing Fabrics | Luxury Curtains, Blinds & Upholstery in Vijayawada",
  description:
    "Draping Vijayawada's finest homes since 1993. Custom-stitched curtains, luxury upholstery, blinds, wallpapers, carpets, and authorized Welspun & Spaces bed linens across Governorpet & Patamata.",
  keywords: [
    "Paradise Furnishing Fabrics",
    "Vijayawada Curtains",
    "Custom Blinds Vijayawada",
    "Upholstery Fabrics Vijayawada",
    "Welspun Spaces Dealer Vijayawada",
    "Governorpet Furnishing",
    "Patamata Furnishing",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-[#F8F6F2] text-[#141414] antialiased">
        {children}
      </body>
    </html>
  );
}
