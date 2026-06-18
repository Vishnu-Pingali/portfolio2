import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Vishnu Vardhan Pingali | Machine Learning & Reinforcement Learning Engineer",
  description:
    "Portfolio of Vishnu Vardhan Pingali, a Machine Learning Engineer specializing in real-time AI systems, reinforcement learning, and safety-critical control engines.",
  keywords: [
    "Vishnu Vardhan Pingali",
    "Machine Learning Engineer",
    "Reinforcement Learning",
    "Real-Time AI Systems",
    "Low-Latency Inference",
    "Safety-Critical AI",
    "Autonomous Spacecraft GNC",
    "Air Traffic Conflict Resolution",
    "Portfolio",
  ],
  authors: [{ name: "Vishnu Vardhan Pingali" }],
  openGraph: {
    title: "Vishnu Vardhan Pingali | Machine Learning & Reinforcement Learning Engineer",
    description:
      "ML Engineer specializing in real-time AI systems, reinforcement learning, and safety-critical control engines.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans bg-[#080808] text-[#f0efe9] antialiased`}
      >
        {/* Film grain overlay */}
        <div className="grain" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
