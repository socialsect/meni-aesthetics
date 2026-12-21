import type { Metadata, Viewport } from "next";
import { Ysabeau } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const ysabeau = Ysabeau({
  subsets: ["latin"],
  variable: "--font-ysabeau",
  // The type is the design: wait for it (it is preloaded) instead of flashing a fallback face.
  display: "block",
});

export const metadata: Metadata = {
  // A concept for a fictional clinic: people with the link can see it, search engines should not list it.
  robots: { index: false, follow: false },
  title: {
    default: "Meni | Doctor-led aesthetics clinic in Chennai",
    template: "%s | Meni",
  },
  description:
    "A private aesthetics clinic in Chennai for Botox and fillers, laser, skin rejuvenation, body contouring and facials. Every plan starts with a consultation.",
};

export const viewport: Viewport = { themeColor: "#f6ebe5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={ysabeau.variable}>
      <body className="font-sans">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
