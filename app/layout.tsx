import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import "./globals.css";

// Montserrat matches the lettering in the VPD logo.
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VPD Restaurant | Menyja",
  description: "Menyja digjitale e VPD Restaurant",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#080b0a",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sq" className={montserrat.className}>
      <body>
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
