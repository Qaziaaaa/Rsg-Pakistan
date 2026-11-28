import Link from "next/link";
import Image from "next/image";
import { Mail, Globe, Share2 } from "lucide-react";
import type { SiteSettingsDTO } from "@/types";

export function Footer({ settings }: { settings: SiteSettingsDTO }) {
  const socialEntries = [
    { key: "linkedin", label: "LinkedIn", url: settings.socialLinks?.linkedin },
    { key: "instagram", label: "Instagram", url: settings.socialLinks?.instagram },
    { key: "twitter", label: "X / Twitter", url: settings.socialLinks?.twitter },
    { key: "facebook", label: "Facebook", url: settings.socialLinks?.facebook },
    { key: "youtube", label: "YouTube", url: settings.socialLinks?.youtube },
    { key: "github", label: "GitHub", url: settings.socialLinks?.github },
  ].filter((item) => Boolean(item.url && item.url.trim().length > 0));

  return (
    <footer className="border-t border-[#087A35]/15 bg-[#F7F9F7] text-[#111111]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Description */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="iCB Regional Student Group Pakistan"
                width={52}
                height={52}
                className="h-13 w-13 rounded-full border border-[#087A35]/15 bg-white p-0.5 object-contain shadow-xs"
              />
              <div>
                <p className="text-base font-bold text-[#111111]">
                  iCB Regional Student Group Pakistan
                </p>
                <p className="text-xs font-semibold tracking-wider text-[#087A35] uppercase">
                  Bioinformatics Student Community
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6B7280]">
              {settings.footerDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-[#064421] uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-[#111111]/80 transition-colors hover:text-[#087A35]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#111111]/80 transition-colors hover:text-[#087A35]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-[#111111]/80 transition-colors hover:text-[#087A35]">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-[#111111]/80 transition-colors hover:text-[#087A35]">
                  Blogs &amp; News
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-[#111111]/80 transition-colors hover:text-[#087A35]">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-[#064421] uppercase">
              Connect
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-[#111111]/80">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#087A35]" aria-hidden="true" />
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="break-all transition-colors hover:text-[#087A35]"
                >
                  {settings.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[#111111]/80">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#087A35]" aria-hidden="true" />
                <span>Pakistan (Online &amp; Regional Activities)</span>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 font-medium text-[#087A35] hover:underline"
                >
                  Contact Us →
                </Link>
              </li>
            </ul>

            {socialEntries.length > 0 && (
              <div className="mt-5">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] uppercase">
                  <Share2 className="h-3.5 w-3.5 text-[#087A35]" aria-hidden="true" />
                  Social Channels
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {socialEntries.map((item) => (
                    <a
                      key={item.key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[#087A35]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#064421] transition-colors hover:bg-[#EAF4EC]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#087A35]/12 pt-8 text-xs text-[#6B7280] sm:flex-row">
          <p>© 2026 iCB Regional Student Group Pakistan. All rights reserved.</p>
          <Link href="/admin" className="transition-colors hover:text-[#087A35]">
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
