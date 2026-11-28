import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "iCB Regional Student Group Pakistan | Bioinformatics Community",
    template: "%s | iCB Regional Student Group Pakistan",
  },
  description:
    "iCB Regional Student Group Pakistan is a student-focused bioinformatics community dedicated to learning, scientific engagement, webinars, workshops, and collaboration across Pakistan.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "iCB Regional Student Group Pakistan",
    title: "iCB Regional Student Group Pakistan | Where Biology Meets Data",
    description:
      "Bringing together curious minds, emerging researchers, and future innovators to explore bioinformatics across Pakistan.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${sourceSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111111]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
