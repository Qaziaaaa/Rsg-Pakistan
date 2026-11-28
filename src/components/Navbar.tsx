"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/blogs", label: "Blogs" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ joinCommunityUrl }: { joinCommunityUrl: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isExternal = joinCommunityUrl.startsWith("http");

  return (
    <header className="sticky top-0 z-40 border-b border-[#087A35]/12 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087A35]"
        >
          <Image
            src="/logo.png"
            alt="iCB Regional Student Group Pakistan"
            width={44}
            height={44}
            priority
            className="h-11 w-11 shrink-0 rounded-full border border-[#087A35]/15 bg-white object-contain p-0.5 shadow-xs"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-tight text-[#111111] sm:text-base">
              iCB Regional Student Group
            </span>
            <span className="text-xs font-semibold tracking-wider text-[#087A35] uppercase">
              Pakistan
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#EAF4EC] font-semibold text-[#064421]"
                    : "text-[#111111]/80 hover:bg-[#F7F9F7] hover:text-[#087A35]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {isExternal ? (
            <a
              href={joinCommunityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-clay-primary px-5 py-2.5 text-sm"
            >
              Join the Community
            </a>
          ) : (
            <Link href={joinCommunityUrl || "/contact"} className="btn-clay-primary px-5 py-2.5 text-sm">
              Join the Community
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#087A35]/15 bg-[#F7F9F7] text-[#111111] transition-colors hover:bg-[#EAF4EC] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-menu"
        className={`overflow-hidden border-t border-[#EAF4EC] bg-white transition-all duration-200 lg:hidden ${
          mobileOpen ? "max-h-[480px] opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-4 sm:px-6">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  active
                    ? "bg-[#EAF4EC] font-semibold text-[#064421]"
                    : "text-[#111111] hover:bg-[#F7F9F7]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="mt-3 pt-3 border-t border-[#EAF4EC]">
            {isExternal ? (
              <a
                href={joinCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-clay-primary w-full px-5 py-3 text-center text-sm"
              >
                Join the Community
              </a>
            ) : (
              <Link
                href={joinCommunityUrl || "/contact"}
                onClick={() => setMobileOpen(false)}
                className="btn-clay-primary w-full px-5 py-3 text-center text-sm"
              >
                Join the Community
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
