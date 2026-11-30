"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Images,
  Megaphone,
  Mail,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/events", label: "Manage Events", icon: Calendar },
  { href: "/admin/blogs", label: "Manage Blogs", icon: FileText },
  { href: "/admin/gallery", label: "Manage Gallery", icon: Images },
  { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
  { href: "/admin/messages", label: "Contact Messages", icon: Mail },
  { href: "/admin/settings", label: "Website Settings", icon: Settings },
];

export function AdminSidebar({
  adminName,
  adminEmail,
}: {
  adminName: string;
  adminEmail: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 border-b border-[#EAF4EC] px-5 py-5">
          <Image
            src="/logo.png"
            alt="ISCB-SC RSG Pakistan"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full border border-[#087A35]/15 bg-white p-0.5 object-contain"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#111111]">
              ISCB-SC RSG Admin
            </p>
            <p className="truncate text-xs text-[#087A35]">{adminName}</p>
          </div>
        </div>

        <nav aria-label="Admin sidebar" className="mt-4 space-y-1 px-3">
          {ADMIN_NAV.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#087A35] font-semibold text-white shadow-xs"
                    : "text-[#111111]/80 hover:bg-[#EAF4EC] hover:text-[#064421]"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#EAF4EC] p-4 space-y-2">
        <p className="truncate px-2 text-xs text-[#6B7280]">{adminEmail}</p>
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#064421] hover:bg-[#EAF4EC]"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          View Public Site
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#b91c1c] hover:bg-[#fef2f2] cursor-pointer"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#087A35]/15 bg-white px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="ISCB-SC RSG Pakistan" width={34} height={34} className="rounded-full border border-[#087A35]/15 bg-white p-0.5 object-contain" />
          <span className="text-sm font-bold text-[#111111]">Admin Dashboard</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#087A35]/15 bg-[#F7F9F7]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-50 w-72 bg-white shadow-xl">
            {navContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#087A35]/12 bg-white lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>
    </>
  );
}
