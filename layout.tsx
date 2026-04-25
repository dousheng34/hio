import type { Metadata } from "next";
import { JetBrains_Mono, Oswald } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const display = Oswald({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AETHER | AI Creative Strategist & Visual Engineer",
  description:
    "Turning noise into meaning. AI creator and visual experience engineer exploring the intersection of generative art, 3D, and brutalist UI design.",
  keywords: [
    "AI creator", "generative art", "portfolio", "AETHER",
    "midjourney", "stable diffusion", "three.js", "creative AI",
  ],
  authors: [{ name: "AETHER" }],
  openGraph: {
    title: "AETHER | AI Creative Strategist",
    description: "Turning noise into meaning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${mono.variable} ${display.variable} font-mono antialiased`}
        style={{ background: "#050505", color: "#f0ece4" }}
      >
        {children}
      </body>
    </html>
  );
}
