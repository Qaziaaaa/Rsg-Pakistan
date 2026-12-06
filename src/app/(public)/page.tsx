import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Users,
  Sprout,
  ArrowRight,
  Calendar,
  GraduationCap,
  MapPin,
  Megaphone,
} from "lucide-react";
import {
  getPublishedAnnouncements,
  getPublishedBlogs,
  getGalleryImages,
  getSiteSettings,
  getUpcomingEvents,
} from "@/lib/data";
import { UNIVERSITY_CHAPTERS } from "@/lib/chapters";
import { EventCard } from "@/components/EventCard";
import { BlogCard } from "@/components/BlogCard";
import { MotionReveal } from "@/components/MotionReveal";
import { ChapterImage } from "@/components/ChapterImage";

async function HomeDynamicSections() {
  const [announcements, upcomingEvents, blogsRes, galleryRes, settings] =
    await Promise.all([
      getPublishedAnnouncements(),
      getUpcomingEvents(3),
      getPublishedBlogs({ limit: 3 }),
      getGalleryImages({ limit: 4 }),
      getSiteSettings(),
    ]);

  const latestBlogs = blogsRes.blogs;
  const activityImages = galleryRes.images;
  const isExternalJoin = Boolean(
    settings.joinCommunityUrl && settings.joinCommunityUrl.startsWith("http")
  );

  return (
    <>
      {/* PRIORITY 0: SLIM ANNOUNCEMENT STRIP */}
      {announcements.length > 0 && (
        <section
          aria-label="Community announcements"
          className="border-b border-[#087A35]/12 bg-[#EAF4EC]/80"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex items-start gap-2.5 sm:items-center">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#087A35] text-white sm:mt-0">
                <Megaphone className="h-3 w-3" aria-hidden="true" />
              </span>
              <p className="text-xs leading-snug text-[#064421] sm:text-sm">
                <strong className="font-semibold">{announcements[0].title}:</strong>{" "}
                <span className="text-[#111111]/80">
                  {announcements[0].content}
                </span>
              </p>
            </div>
            <Link
              href="/events"
              className="shrink-0 text-xs font-semibold text-[#087A35] hover:underline"
            >
              View updates →
            </Link>
          </div>
        </section>
      )}

      {/* PRIORITY 1: HERO */}
      <section
        className={`bg-molecular-pattern relative flex items-center overflow-hidden border-b border-[#087A35]/10 ${
          announcements.length > 0
            ? "min-h-[calc(100svh-7.25rem)]"
            : "min-h-[calc(100svh-4.375rem)]"
        }`}
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-14">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#087A35] uppercase">
              <span className="h-0.5 w-6 bg-[#087A35]" aria-hidden="true" />
              {settings.organizationTagline || "ISCB-SC RSG PAKISTAN"}
            </p>

            <h1 className="hero-display mt-4 font-extrabold text-[#111111]">
              Decoding Life.
              <span className="mt-1 block text-[#087A35]">
                Building Pakistan&apos;s Bioinformatics Future.
              </span>
            </h1>

            <p className="prose-pretty mt-4 max-w-[52ch] text-sm leading-relaxed text-[#4B5563] sm:text-base">
              The official ISCB Student Council regional group in Pakistan.
              Hands-on workshops, open seminars, and university chapters for
              students advancing computational biology.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/events"
                className="btn-clay-primary w-full px-6 py-3.5 text-sm sm:w-auto"
              >
                Explore Upcoming Events
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="btn-clay-secondary w-full px-6 py-3.5 text-sm sm:w-auto"
              >
                About Our Community
              </Link>
            </div>

            <dl className="tabular-nums-std mt-8 grid grid-cols-3 gap-6 border-t border-[#087A35]/12 pt-6 sm:max-w-md">
              <div>
                <dd className="text-xl font-extrabold tracking-tight text-[#111111] sm:text-2xl">
                  500<span className="text-[#087A35]">+</span>
                </dd>
                <dt className="mt-0.5 text-xs font-medium text-[#6B7280]">
                  Students
                </dt>
              </div>
              <div>
                <dd className="text-xl font-extrabold tracking-tight text-[#111111] sm:text-2xl">
                  25<span className="text-[#087A35]">+</span>
                </dd>
                <dt className="mt-0.5 text-xs font-medium text-[#6B7280]">
                  Sessions
                </dt>
              </div>
              <div>
                <dd className="text-xl font-extrabold tracking-tight text-[#111111] sm:text-2xl">
                  15<span className="text-[#087A35]">+</span>
                </dd>
                <dt className="mt-0.5 text-xs font-medium text-[#6B7280]">
                  Campuses
                </dt>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-[#087A35]/15 bg-white p-2 shadow-md lg:max-w-none">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAF4EC]">
                <Image
                  src="/hero-lab.jpg"
                  alt="Bioinformatics researcher analyzing genomic sequences and molecular structures in a laboratory"
                  fill
                  priority
                  fetchPriority="high"
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRIORITY 2: UPCOMING EVENTS */}
      <section className="bg-white py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-[#087A35] uppercase">
                Live &amp; Upcoming
              </p>
              <h2 className="heading-balance mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                What&apos;s Happening Next
              </h2>
              <p className="prose-pretty mt-2.5 text-base text-[#6B7280]">
                Join interactive webinars, hands-on workshops, and seminars
                designed for students at every level.
              </p>
            </div>
            <Link
              href="/events"
              className="btn-clay-secondary self-start px-5 py-2.5 text-sm sm:self-auto"
            >
              All Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#087A35]/12 bg-[#F7F9F7] px-6 py-14 text-center">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#087A35]">
                <Calendar className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 text-base font-semibold text-[#111111] sm:text-lg">
                Something exciting is in the works. Check back soon for our
                upcoming community events.
              </p>
              <Link
                href="/events"
                className="btn-clay-primary mt-6 px-5 py-2.5 text-sm"
              >
                Explore Past Events
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PRIORITY 3: CORE VALUE PILLARS */}
      <section className="section-defer border-y border-[#087A35]/10 bg-[#F7F9F7] py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#087A35] uppercase">
              Why Join Us
            </p>
            <h2 className="heading-balance mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
              Built for Curious Minds in Bioinformatics
            </h2>
          </MotionReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Learn Practical Skills",
                description:
                  "Master Python, R, sequence analysis, and genomics workflows through guided student workshops.",
              },
              {
                icon: Users,
                title: "Connect Nationwide",
                description:
                  "Meet peers, mentors, and researchers across Pakistani universities and the global ISCB network.",
              },
              {
                icon: Sprout,
                title: "Grow Through Research",
                description:
                  "Engage in seminars, journal discussions, and collaborative projects that build real confidence.",
              },
            ].map((item, idx) => (
              <MotionReveal key={item.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-[#087A35]/10 bg-white p-7 shadow-2xs transition-colors hover:border-[#087A35]/25">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#087A35]">
                    <item.icon className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="prose-pretty mt-2 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                    {item.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRIORITY 4: UNIVERSITY CHAPTERS */}
      <section className="section-defer bg-white py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-[#087A35] uppercase">
                Campus Network
              </p>
              <h2 className="heading-balance mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                University Chapters Across Pakistan
              </h2>
              <p className="prose-pretty mt-2.5 text-base text-[#6B7280]">
                Student-led chapters bringing study circles and computational
                biology workshops to campuses nationwide.
              </p>
            </div>
            <Link
              href="/about#chapters"
              className="btn-clay-secondary self-start px-5 py-2.5 text-sm sm:self-auto"
            >
              View All Chapters
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {UNIVERSITY_CHAPTERS.slice(0, 3).map((chapter, idx) => (
              <MotionReveal key={chapter.university} delay={idx * 0.05}>
                <div className="clay-card flex h-full flex-col overflow-hidden rounded-2xl border border-[#087A35]/12 bg-[#F7F9F7]">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAF4EC]">
                    <ChapterImage
                      src={chapter.image}
                      alt={`${chapter.fullName} campus`}
                      label={chapter.university}
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#064421] shadow-xs">
                      <MapPin className="h-3 w-3 text-[#087A35]" aria-hidden="true" />
                      {chapter.city}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <GraduationCap
                          className="h-4 w-4 shrink-0 text-[#087A35]"
                          aria-hidden="true"
                        />
                        <h3 className="text-base font-bold text-[#111111]">
                          {chapter.university}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs text-[#6B7280]">
                        {chapter.fullName}
                      </p>
                    </div>
                    <p className="mt-3.5 border-t border-[#087A35]/10 pt-3 text-xs font-semibold text-[#087A35]">
                      {chapter.focus}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRIORITY 5: COMMUNITY IN ACTION */}
      <section className="section-defer border-y border-[#087A35]/10 bg-[#F7F9F7] py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#087A35] uppercase">
                Community Moments
              </p>
              <h2 className="heading-balance mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                Learning Beyond the Classroom
              </h2>
              <p className="prose-pretty mt-3.5 text-base leading-relaxed text-[#6B7280]">
                From hands-on coding sessions to national webinars and student
                symposia, explore how our community brings computational biology
                to life.
              </p>

              <div className="mt-7">
                <Link
                  href="/gallery"
                  className="btn-clay-primary px-6 py-3 text-sm sm:text-base"
                >
                  Explore Gallery
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-7">
              {activityImages.slice(0, 3).map((img, i) => (
                <Link
                  key={img._id}
                  href="/gallery"
                  className={`group relative overflow-hidden rounded-2xl border border-[#087A35]/12 bg-[#EAF4EC] ${
                    i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={img.imageUrl}
                    alt={img.title}
                    fill
                    loading="lazy"
                    quality={75}
                    sizes={
                      i === 0
                        ? "(max-width: 1024px) 100vw, 660px"
                        : "(max-width: 1024px) 50vw, 320px"
                    }
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111111]/75 via-[#111111]/25 to-transparent p-4">
                    <p className="text-sm font-semibold text-white">
                      {img.title}
                    </p>
                    <p className="text-xs text-[#EAF4EC]/90">{img.album}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRIORITY 6: LATEST STORIES & GUIDES (BLOGS) */}
      <section className="section-defer bg-white py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-[#087A35] uppercase">
                Editorial &amp; Guides
              </p>
              <h2 className="heading-balance mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                Insights, Ideas &amp; Stories
              </h2>
              <p className="prose-pretty mt-2.5 text-base text-[#6B7280]">
                Student roadmaps, bioinformatics tutorials, and reflections from
                our community.
              </p>
            </div>
            <Link
              href="/blogs"
              className="btn-clay-secondary self-start px-5 py-2.5 text-sm sm:self-auto"
            >
              All Articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestBlogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        </div>
      </section>

      {/* PRIORITY 7: FOCUSED FINAL CALL TO ACTION */}
      <section className="section-defer bg-molecular-dark py-18 text-white sm:py-22">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="heading-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Be Part of the Scientific Conversation.
          </h2>
          <p className="prose-pretty mx-auto mt-4 max-w-[54ch] text-base leading-relaxed text-[#EAF4EC]/90 sm:text-lg">
            Whether you&apos;re just starting out in bioinformatics or already
            building research skills, you have a place in our community.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
            {isExternalJoin ? (
              <a
                href={settings.joinCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-clay-secondary w-full px-7 py-3.5 text-sm sm:w-auto sm:text-base"
              >
                Join Our Community
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href={settings.joinCommunityUrl || "/contact"}
                className="btn-clay-secondary w-full px-7 py-3.5 text-sm sm:w-auto sm:text-base"
              >
                Join Our Community
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto sm:text-base"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="h-96 animate-pulse rounded-3xl bg-[#EAF4EC]/60" />
        </div>
      }
    >
      <HomeDynamicSections />
    </Suspense>
  );
}
