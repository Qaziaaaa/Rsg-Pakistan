import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import type { EventDTO } from "@/types";

export function EventCard({
  event,
  isUpcoming = true,
}: {
  event: EventDTO;
  isUpcoming?: boolean;
}) {
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="clay-card group flex flex-col overflow-hidden rounded-2xl border border-[#087A35]/12 bg-white">
      <Link
        href={`/events/${event.slug}`}
        className="card-media-fluid relative block w-full overflow-hidden bg-[#EAF4EC]"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={event.coverImage.url}
          alt={event.title}
          fill
          loading="lazy"
          quality={75}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#064421] shadow-xs">
            {event.category}
          </span>
          <span
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold shadow-xs ${
              isUpcoming
                ? "bg-[#087A35] text-white"
                : "bg-[#111111]/85 text-white"
            }`}
          >
            {isUpcoming ? "Upcoming" : "Past"}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs font-medium text-[#6B7280]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#087A35]" aria-hidden="true" />
            {formattedDate}
          </span>
          <span className="inline-flex items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#087A35]" aria-hidden="true" />
            <span className="truncate">{event.location}</span>
          </span>
        </div>

        <h3 className="heading-balance mt-2.5 line-clamp-2 text-base font-bold leading-snug text-[#111111] transition-colors group-hover:text-[#087A35] sm:text-lg">
          <Link href={`/events/${event.slug}`}>{event.title}</Link>
        </h3>

        <p className="prose-pretty mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#6B7280]">
          {event.description}
        </p>

        <div className="mt-4 border-t border-[#EAF4EC] pt-3.5">
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087A35] transition-all group-hover:gap-2.5"
          >
            View event details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
