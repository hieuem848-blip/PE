import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import Footer from "@/app/components/layout/Footer";
import "./globals.css";
import Header from "@/app/components/layout/Header";
import Topbar from "@/app/components/layout/Topbar";
import { CartProvider } from "@/app/context/CartContext";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <CartProvider>
          <Topbar />
          <Header />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}