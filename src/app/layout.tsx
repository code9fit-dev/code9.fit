import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { HeaderNav } from "@/components/HeaderNav";
import { AuthProvider } from "@/lib/auth/context";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "../fonts/space-grotesk.woff2",
  variable: "--font-space-grotesk",
  weight: "400 700",
  display: "swap",
});

const plexSans = localFont({
  src: "../fonts/plex-sans.woff2",
  variable: "--font-plex-sans",
  weight: "400 600",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "../fonts/plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Code9 Fitness — Systems, Not Guesswork",
  description:
    "Specialist-level programming, adaptive AI coaching, and human oversight — for less than one session a month. Nine specialist coaches, four tiers, one human-reviewed safety layer.",
  openGraph: {
    title: "Code9 Fitness — Systems, Not Guesswork",
    description:
      "Elite coaching, systemized. Nine specialist coaches, four tiers, one human-reviewed safety layer.",
    siteName: "Code9 Fitness",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="warm-sand"
      className={`${spaceGrotesk.variable} ${plexSans.variable} ${plexMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <HeaderNav />
          {children}
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
