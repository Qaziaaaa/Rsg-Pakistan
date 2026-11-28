import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { getPublishedEvents } from "@/lib/data";
import { getNowMs } from "@/lib/date";
import { EventCard } from "@/components/EventCard";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore upcoming and past webinars, workshops, seminars, and community events organized by iCB Regional Student Group Pakistan.",
};

const CATEGORIES = [
  "All",
  "Webinar",
  "Workshop",
  "Seminar",
  "Conference",
  "Community Activity",
];

async function EventsContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ category?: string; page?: string }>;
}) {
  await connection();
  const params = await searchParamsPromise;
  const activeCategory = params.category || "All";
  const page = Math.max(1, Number(params.page || 1));

  const { events, total } = await getPublishedEvents({
    category: activeCategory,
    page,
    limit: 12,
  });

  const now = getNowMs();
  const upcoming = events
    .filter((e) => new Date(e.date).getTime() >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const past = events
    .filter((e) => new Date(e.date).getTime() < now)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalPages = Math.max(1, Math.ceil(total / 12));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Category Filters */}
      <div className="mb-12 flex flex-wrap gap-2" role="navigation" aria-label="Event categories">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat;
          const href =
            cat === "All" ? "/events" : `/events?category=${encodeURIComponent(cat)}`;
          return (
            <Link
              key={cat}
              href={href}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                isSelected
                  ? "bg-[#087A35] text-white shadow-xs"
                  : "border border-[#087A35]/15 bg-white text-[#064421] hover:bg-[#EAF4EC]"
              }`}
            >
              {cat}
            </Link>
          );
        })}
      </div>

      {/* Upcoming Events */}
      <section aria-labelledby="upcoming-heading">
        <div className="flex items-center justify-between border-b border-[#087A35]/12 pb-4">
          <h2 id="upcoming-heading" className="text-2xl font-bold text-[#111111]">
            Upcoming Events
          </h2>
          <span className="rounded-full bg-[#EAF4EC] px-3 py-1 text-xs font-semibold text-[#064421]">
            {upcoming.length} scheduled
          </span>
        </div>

        {upcoming.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#087A35]/12 bg-[#F7F9F7] px-6 py-14 text-center">
            <Calendar className="mx-auto h-8 w-8 text-[#087A35]" aria-hidden="true" />
            <p className="mt-3 text-base font-semibold text-[#111111]">
              Something exciting is in the works. Check back soon for our
              upcoming community events.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((event) => (
              <EventCard key={event._id} event={event} isUpcoming={true} />
            ))}
          </div>
        )}
      </section>

      {/* Past Events */}
      <section aria-labelledby="past-heading" className="mt-20">
        <div className="flex items-center justify-between border-b border-[#087A35]/12 pb-4">
          <h2 id="past-heading" className="text-2xl font-bold text-[#111111]">
            Past Events
          </h2>
          <span className="rounded-full bg-[#F7F9F7] px-3 py-1 text-xs font-semibold text-[#6B7280]">
            Archive ({past.length})
          </span>
        </div>

        {past.length === 0 ? (
          <p className="mt-6 text-sm text-[#6B7280]">
            No past events found in this category.
          </p>
        ) : (
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {past.map((event) => (
              <EventCard key={event._id} event={event} isUpcoming={false} />
            ))}
          </div>
        )}
      </section>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-14 flex items-center justify-center gap-3">
          {page > 1 && (
            <Link
              href={`/events?page=${page - 1}${activeCategory !== "All" ? `&category=${encodeURIComponent(activeCategory)}` : ""}`}
              className="btn-clay-secondary px-4 py-2 text-sm"
            >
              Previous
            </Link>
          )}
          <span className="text-sm font-medium text-[#6B7280]">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/events?page=${page + 1}${activeCategory !== "All" ? `&category=${encodeURIComponent(activeCategory)}` : ""}`}
              className="btn-clay-secondary px-4 py-2 text-sm"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  return (
    <div>
      <section className="bg-molecular-pattern border-b border-[#087A35]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#087A35]/20 bg-white px-4 py-1.5 text-xs font-bold tracking-widest text-[#087A35] uppercase">
            Community Calendar
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
            Explore Our Events
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B7280] sm:text-lg">
            From interactive webinars to hands-on workshops and scientific
            gatherings, discover the activities that bring our bioinformatics
            community together.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-7 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 animate-pulse rounded-2xl bg-[#EAF4EC]/50" />
              ))}
            </div>
          </div>
        }
      >
        <EventsContent searchParamsPromise={searchParams} />
      </Suspense>
    </div>
  );
}
