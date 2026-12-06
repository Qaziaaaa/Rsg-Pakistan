"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  CalendarClock,
  FileText,
  Images,
  Mail,
  AlertTriangle,
  Plus,
} from "lucide-react";
import type { BlogDTO, DashboardStats, EventDTO } from "@/types";

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentEvents, setRecentEvents] = useState<EventDTO[]>([]);
  const [recentBlogs, setRecentBlogs] = useState<BlogDTO[]>([]);
  const [dbConfigured, setDbConfigured] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/overview")
      .then((res) => res.json())
      .then((data) => {
        if (data.stats) setStats(data.stats);
        if (data.recentEvents) setRecentEvents(data.recentEvents);
        if (data.recentBlogs) setRecentBlogs(data.recentBlogs);
        if (typeof data.databaseConfigured === "boolean") {
          setDbConfigured(data.databaseConfigured);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    {
      label: "Total Events",
      value: stats?.totalEvents ?? 0,
      icon: Calendar,
      href: "/admin/events",
    },
    {
      label: "Upcoming Events",
      value: stats?.upcomingEvents ?? 0,
      icon: CalendarClock,
      href: "/admin/events",
    },
    {
      label: "Published Blogs",
      value: stats?.publishedBlogs ?? 0,
      icon: FileText,
      href: "/admin/blogs",
    },
    {
      label: "Gallery Images",
      value: stats?.galleryImages ?? 0,
      icon: Images,
      href: "/admin/gallery",
    },
    {
      label: "Unread Messages",
      value: stats?.unreadMessages ?? 0,
      icon: Mail,
      href: "/admin/messages",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111] sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Manage events, articles, gallery archives, announcements, and
            community settings.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/events" className="btn-clay-primary px-4 py-2.5 text-sm">
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Event
          </Link>
          <Link href="/admin/blogs" className="btn-clay-secondary px-4 py-2.5 text-sm">
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Article
          </Link>
        </div>
      </div>

      {!dbConfigured && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">MongoDB is not configured yet.</p>
            <p className="mt-0.5 text-amber-800">
              Set <code className="font-mono">MONGODB_URI</code> in your{" "}
              <code className="font-mono">.env</code> file and run{" "}
              <code className="font-mono">npm run seed</code> to enable live
              database persistence.
            </p>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="clay-card rounded-2xl border border-[#087A35]/12 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#6B7280] uppercase">
                {card.label}
              </span>
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#087A35]">
                <card.icon className="h-4 w-4" aria-hidden="true" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#111111]">
              {loading ? "..." : card.value}
            </p>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#087A35]/12 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#EAF4EC] pb-3">
            <h2 className="text-lg font-bold text-[#111111]">Recent Events</h2>
            <Link href="/admin/events" className="text-xs font-semibold text-[#087A35] hover:underline">
              Manage all →
            </Link>
          </div>
          {recentEvents.length === 0 ? (
            <p className="mt-4 text-sm text-[#6B7280]">No events recorded yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[#EAF4EC]">
              {recentEvents.map((ev) => (
                <li key={ev._id} className="flex items-center justify-between py-3 text-sm">
                  <div className="min-w-0 pr-3">
                    <p className="truncate font-semibold text-[#111111]">{ev.title}</p>
                    <p className="text-xs text-[#6B7280]">
                      {ev.category} · {new Date(ev.date).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${
                      ev.status === "published"
                        ? "bg-[#EAF4EC] text-[#064421]"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {ev.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-[#087A35]/12 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#EAF4EC] pb-3">
            <h2 className="text-lg font-bold text-[#111111]">Recent Articles</h2>
            <Link href="/admin/blogs" className="text-xs font-semibold text-[#087A35] hover:underline">
              Manage all →
            </Link>
          </div>
          {recentBlogs.length === 0 ? (
            <p className="mt-4 text-sm text-[#6B7280]">No blog posts recorded yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[#EAF4EC]">
              {recentBlogs.map((blog) => (
                <li key={blog._id} className="flex items-center justify-between py-3 text-sm">
                  <div className="min-w-0 pr-3">
                    <p className="truncate font-semibold text-[#111111]">{blog.title}</p>
                    <p className="text-xs text-[#6B7280]">
                      {blog.category} · {blog.author}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${
                      blog.status === "published"
                        ? "bg-[#EAF4EC] text-[#064421]"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {blog.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
