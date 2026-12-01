import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Sugandh Perfumes — Fragrances Poured by Hand",
  description:
    "Small-batch luxury fragrances. Discover oud, floral, woody and amber perfumes composed and bottled in India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <StoreProvider>
          {/* Announcement bar — copy is a single editable constant for now */}
          <div className="bg-obsidian text-ivory text-center text-[0.68rem] tracking-[0.22em] uppercase py-2.5 px-4">
            Complimentary shipping over ₹3,000 · New: The Noir Collection
          </div>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
