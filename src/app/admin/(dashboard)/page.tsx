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
  Megaphone,
  Settings,
  ArrowRight,
  Inbox,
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
      label: "Gallery Photos",
      value: stats?.galleryImages ?? 0,
      icon: Images,
      href: "/admin/gallery",
    },
    {
      label: "Unread Messages",
      value: stats?.unreadMessages ?? 0,
      icon: Mail,
      href: "/admin/messages",
      highlight: (stats?.unreadMessages ?? 0) > 0,
    },
  ];

  const quickActions = [
    {
      label: "Create Event",
      hint: "Schedule webinar or workshop",
      href: "/admin/events",
      icon: Plus,
    },
    {
      label: "Write Article",
      hint: "Publish a blog or tutorial",
      href: "/admin/blogs",
      icon: FileText,
    },
    {
      label: "Upload Photos",
      hint: "Add pictures to gallery",
      href: "/admin/gallery",
      icon: Images,
    },
    {
      label: "Post Notice",
      hint: "Update homepage banner",
      href: "/admin/announcements",
      icon: Megaphone,
    },
    {
      label: "Site Settings",
      hint: "Update email & social links",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111] sm:text-3xl">
            Welcome to Your Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Everything you need to manage events, articles, photos, and
            community inquiries in one place.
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
              Set <code className="font-mono">MONGODB_URI</code> in your environment
              to enable live database persistence.
            </p>
          </div>
        </div>
      )}

      {/* Proactive Unread Inbox Notification */}
      {!loading && (stats?.unreadMessages ?? 0) > 0 && (
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#087A35]/25 bg-[#EAF4EC]/80 p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#087A35] text-white">
              <Inbox className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#064421]">
                You have {stats?.unreadMessages} unread contact{" "}
                {stats?.unreadMessages === 1 ? "message" : "messages"}
              </p>
              <p className="text-xs text-[#064421]/80">
                Visitors submitted inquiries through your Contact Us page.
              </p>
            </div>
          </div>
          <Link
            href="/admin/messages"
            className="btn-clay-primary shrink-0 px-4 py-2 text-xs sm:text-sm"
          >
            Review Inbox
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className={`clay-card rounded-2xl border bg-white p-5 ${
              card.highlight
                ? "border-[#087A35]/40 ring-2 ring-[#087A35]/10"
                : "border-[#087A35]/12"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#6B7280] uppercase">
                {card.label}
              </span>
              <div
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                  card.highlight
                    ? "bg-[#087A35] text-white"
                    : "bg-[#EAF4EC] text-[#087A35]"
                }`}
              >
                <card.icon className="h-4 w-4" aria-hidden="true" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#111111]">
              {loading ? "..." : card.value}
            </p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <section aria-labelledby="quick-actions-heading">
        <h2
          id="quick-actions-heading"
          className="text-xs font-bold tracking-wider text-[#6B7280] uppercase"
        >
          Quick Tasks
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="group flex items-start gap-3 rounded-2xl border border-[#087A35]/12 bg-white p-4 transition-all hover:border-[#087A35]/35 hover:bg-[#EAF4EC]/30"
            >
              <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F7F9F7] text-[#087A35] group-hover:bg-[#087A35] group-hover:text-white transition-colors">
                <action.icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#111111]">{action.label}</p>
                <p className="mt-0.5 text-xs text-[#6B7280]">{action.hint}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#087A35]/12 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#EAF4EC] pb-3">
            <h2 className="text-lg font-bold text-[#111111]">Recent Events</h2>
            <Link href="/admin/events" className="text-xs font-semibold text-[#087A35] hover:underline">
              Manage all →
            </Link>
          </div>
          {loading ? (
            <div className="mt-4 space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 animate-pulse rounded-xl bg-[#EAF4EC]/50" />
              ))}
            </div>
          ) : recentEvents.length === 0 ? (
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
                    className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold capitalize ${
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
          {loading ? (
            <div className="mt-4 space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 animate-pulse rounded-xl bg-[#EAF4EC]/50" />
              ))}
            </div>
          ) : recentBlogs.length === 0 ? (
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
                    className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold capitalize ${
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
