import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Clock, MapPin, ArrowLeft, ExternalLink } from "lucide-react";
import { getEventBySlug } from "@/lib/data";
import { getNowMs } from "@/lib/date";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) {
    return { title: "Event Not Found" };
  }
  return {
    title: event.title,
    description: event.description.slice(0, 160),
    openGraph: {
      title: event.title,
      description: event.description.slice(0, 160),
      images: event.coverImage?.url ? [event.coverImage.url] : [],
    },
  };
}

async function EventDetailContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await paramsPromise;
  const event = await getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const eventDate = new Date(event.date);
  const isUpcoming = eventDate.getTime() >= getNowMs();
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const formattedTime = eventDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/events"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#087A35] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Events
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <span className="rounded-lg bg-[#EAF4EC] px-3 py-1 text-xs font-bold text-[#064421]">
          {event.category}
        </span>
        <span
          className={`rounded-lg px-3 py-1 text-xs font-bold ${
            isUpcoming ? "bg-[#087A35] text-white" : "bg-[#111111] text-white"
          }`}
        >
          {isUpcoming ? "Upcoming Event" : "Past Event"}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
        {event.title}
      </h1>

      <div className="mt-6 grid gap-4 rounded-2xl border border-[#087A35]/15 bg-[#F7F9F7] p-5 sm:grid-cols-3">
        <div className="flex items-start gap-3">
          <Calendar className="mt-0.5 h-5 w-5 text-[#087A35]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold text-[#6B7280] uppercase">Date</p>
            <p className="text-sm font-semibold text-[#111111]">{formattedDate}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-5 w-5 text-[#087A35]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold text-[#6B7280] uppercase">Time</p>
            <p className="text-sm font-semibold text-[#111111]">{formattedTime}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 text-[#087A35]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold text-[#6B7280] uppercase">
              {event.isOnline ? "Platform" : "Venue"}
            </p>
            <p className="text-sm font-semibold text-[#111111]">{event.location}</p>
          </div>
        </div>
      </div>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#087A35]/12 bg-[#EAF4EC]">
        <Image
          src={event.coverImage.url}
          alt={event.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      <div className="mt-8 space-y-4 text-base leading-relaxed text-[#111111]/90 whitespace-pre-line">
        {event.description}
      </div>

      {isUpcoming && event.registrationUrl && (
        <div className="mt-10 rounded-2xl border border-[#087A35]/20 bg-[#EAF4EC]/60 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#064421]">
              Interested in Attending?
            </h2>
            <p className="text-sm text-[#064421]/80">
              Reserve your spot using the official registration link.
            </p>
          </div>
          <a
            href={event.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-clay-primary px-6 py-3 text-sm shrink-0"
          >
            Register Now
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}

      {event.galleryImages && event.galleryImages.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-[#111111]">Event Photographs</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {event.galleryImages.map((img, i) => (
              <div
                key={`${img.url}-${i}`}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#087A35]/12 bg-[#F7F9F7]"
              >
                <Image
                  src={img.url}
                  alt={`${event.title} photo ${i + 1}`}
                  fill
                  loading="lazy"
                  quality={75}
                  sizes="(max-width: 640px) 100vw, 440px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-96 animate-pulse rounded-2xl bg-[#EAF4EC]/50" />
        </div>
      }
    >
      <EventDetailContent paramsPromise={params} />
    </Suspense>
  );
}
