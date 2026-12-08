import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealInit } from "@/components/RevealInit";
import { brand } from "@/content/site";

export const metadata: Metadata = {
  title: `${brand.name}: weddings in the Himalaya`,
  description:
    "Fixed-price wedding packages across Nepal, from a sunrise vow at Annapurna Base Camp to three days in a Gurung village. One price, one team, every guest looked after.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E1322",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <Suspense fallback={null}>
          <RevealInit />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
