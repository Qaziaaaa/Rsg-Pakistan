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
      getGalleryImages({ limit: 6 }),
      getSiteSettings(),
    ]);

  const latestBlogs = blogsRes.blogs;
  const activityImages = galleryRes.images;

  return (
    <>
      {/* ANNOUNCEMENT BANNER */}
      {announcements.length > 0 && (
        <section
          aria-label="Community announcements"
          className="border-b border-[#087A35]/15 bg-[#EAF4EC]/85"
        >
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5 sm:items-center">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#087A35] text-white sm:mt-0">
                  <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <p className="text-sm text-[#064421]">
                  <span className="font-bold">{announcements[0].title}:</span>{" "}
                  <span className="text-[#111111]/85">
                    {announcements[0].content}
                  </span>
                </p>
              </div>
              <Link
                href="/events"
                className="shrink-0 text-xs font-bold tracking-wide text-[#087A35] uppercase hover:underline"
              >
                View Updates →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 1: HERO */}
      <section className="bg-molecular-pattern relative overflow-hidden border-b border-[#087A35]/10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-22 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#087A35]/20 bg-white px-4 py-1.5 text-xs font-bold tracking-widest text-[#087A35] uppercase shadow-xs">
              {settings.organizationTagline || "ISCB-SC RSG PAKISTAN"}
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#111111] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              Where Biology Meets Data, Discovery Meets{" "}
              <span className="text-[#087A35]">Community.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6B7280] sm:text-lg">
              Bringing together curious minds, emerging researchers, and future
              innovators to explore the world of bioinformatics. We create
              opportunities to learn, connect, and grow through scientific
              events, educational sessions, and collaborative experiences across
              Pakistan.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/about" className="btn-clay-primary px-6 py-3.5 text-sm sm:text-base">
                Explore Our Community
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/events" className="btn-clay-secondary px-6 py-3.5 text-sm sm:text-base">
                Discover Upcoming Events
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#087A35]/15 pt-7 sm:max-w-md">
              <div>
                <dt className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
                  Members
                </dt>
                <dd className="mt-1 text-2xl font-extrabold text-[#111111] sm:text-3xl">
                  500<span className="text-[#087A35]">+</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
                  Events
                </dt>
                <dd className="mt-1 text-2xl font-extrabold text-[#111111] sm:text-3xl">
                  25<span className="text-[#087A35]">+</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
                  Universities
                </dt>
                <dd className="mt-1 text-2xl font-extrabold text-[#111111] sm:text-3xl">
                  15<span className="text-[#087A35]">+</span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-[#087A35]/18 bg-white p-2.5 shadow-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EAF4EC]">
                <Image
                  src="/hero-lab.jpg"
                  alt="Bioinformatics researcher analyzing genomic sequences and molecular structures in a laboratory"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 576px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
              Connecting Minds Through Bioinformatics
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6B7280] sm:text-lg">
              Bioinformatics is transforming how we understand biology, health,
              and scientific research. Our community aims to make this evolving
              field more accessible by bringing students and enthusiasts
              together through learning opportunities, shared experiences, and
              scientific engagement.
            </p>
          </MotionReveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Learn Together",
                description:
                  "Build practical skills in Python, R, genomics, and real bioinformatics tools through guided workshops and educational sessions.",
              },
              {
                icon: Users,
                title: "Connect & Collaborate",
                description:
                  "Network with students, researchers, and mentors across Pakistan and connect with the global ISCB Student Council community.",
              },
              {
                icon: Sprout,
                title: "Grow Through Experiences",
                description:
                  "Gain exposure to biological data projects, scientific discussions, seminars, and hackathons that sharpen problem-solving.",
              },
            ].map((item, idx) => (
              <MotionReveal key={item.title} delay={idx * 0.08}>
                <div className="clay-card flex h-full flex-col rounded-2xl border border-[#087A35]/12 bg-[#F7F9F7] p-8 hover:bg-[#EAF4EC]/50">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#087A35]/20 bg-white text-[#087A35] shadow-xs">
                    <item.icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                    {item.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: UPCOMING EVENTS */}
      <section className="bg-molecular-pattern border-y border-[#087A35]/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                What&apos;s Happening Next?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6B7280] sm:text-lg">
                Stay connected with the latest webinars, workshops, seminars,
                and opportunities organized by our community.
              </p>
            </div>
            <Link href="/events" className="btn-clay-secondary shrink-0 px-5 py-3 text-sm">
              Explore All Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-[#087A35]/15 bg-white px-6 py-16 text-center shadow-xs">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#087A35]">
                <Calendar className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 text-lg font-semibold text-[#111111]">
                Something exciting is in the works. Check back soon for our
                upcoming community events.
              </p>
              <Link href="/events" className="btn-clay-primary mt-6 px-5 py-2.5 text-sm">
                View Past Events
              </Link>
            </div>
          ) : (
            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: OUR ACTIVITIES */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                Learning Beyond the Classroom
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6B7280] sm:text-lg">
                Every session, discussion, and gathering creates an opportunity
                to exchange ideas and explore new possibilities. Take a look at
                how our community brings bioinformatics learning to life.
              </p>

              <ul className="mt-6 grid grid-cols-2 gap-2.5 text-sm font-medium text-[#064421]">
                {[
                  "Webinars",
                  "Workshops",
                  "Seminars",
                  "Conferences",
                  "Student Gatherings",
                  "Scientific Discussions",
                ].map((activity) => (
                  <li
                    key={activity}
                    className="flex items-center gap-2 rounded-lg bg-[#EAF4EC]/70 px-3 py-2"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#087A35]" />
                    {activity}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link href="/gallery" className="btn-clay-primary px-6 py-3.5 text-sm sm:text-base">
                  Explore Our Gallery
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Asymmetric Image-Focused Grid */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              {activityImages.slice(0, 4).map((img, i) => (
                <Link
                  key={img._id}
                  href="/gallery"
                  className={`group relative overflow-hidden rounded-2xl border border-[#087A35]/12 bg-[#EAF4EC] ${
                    i === 0
                      ? "col-span-2 aspect-[16/9]"
                      : i === 1
                        ? "aspect-[4/3]"
                        : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={img.imageUrl}
                    alt={img.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111111]/75 to-transparent p-4">
                    <p className="text-sm font-semibold text-white">{img.title}</p>
                    <p className="text-xs text-[#EAF4EC]">{img.album}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: LATEST BLOGS */}
      <section className="bg-[#F7F9F7] border-t border-[#087A35]/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                Insights, Ideas &amp; Community Stories
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6B7280] sm:text-lg">
                Explore perspectives, educational resources, scientific
                discussions, and updates from the world of bioinformatics and
                our community.
              </p>
            </div>
            <Link href="/blogs" className="btn-clay-secondary shrink-0 px-5 py-3 text-sm">
              Explore All Articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {latestBlogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: UNIVERSITY CHAPTERS OVERVIEW */}
      <section className="bg-white border-t border-[#087A35]/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#087A35] uppercase">
                Campus Network
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                University Chapters Across Pakistan
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6B7280] sm:text-lg">
                Student-led chapters bringing bioinformatics workshops, study
                circles, and scientific collaboration to campuses nationwide.
              </p>
            </div>
            <Link
              href="/about#chapters"
              className="btn-clay-secondary shrink-0 px-5 py-3 text-sm"
            >
              Explore All Chapters
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {UNIVERSITY_CHAPTERS.slice(0, 3).map((chapter, idx) => (
              <MotionReveal key={chapter.university} delay={idx * 0.06}>
                <div className="clay-card flex h-full flex-col overflow-hidden rounded-2xl border border-[#087A35]/15 bg-[#F7F9F7] hover:bg-[#EAF4EC]/40">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAF4EC]">
                    <ChapterImage
                      src={chapter.image}
                      alt={`${chapter.fullName} campus`}
                      label={chapter.university}
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-[#087A35]/20 bg-white/95 px-3 py-1 text-xs font-semibold text-[#064421] shadow-xs backdrop-blur-xs">
                      <MapPin className="h-3 w-3 text-[#087A35]" aria-hidden="true" />
                      {chapter.city}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#087A35]/20 bg-white text-[#087A35]">
                          <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <h3 className="text-lg font-bold text-[#111111]">
                          {chapter.university}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-[#6B7280]">
                        {chapter.fullName}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-[#087A35]/10 pt-3 text-sm font-medium text-[#087A35]">
                      {chapter.focus}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: COMMUNITY CALL TO ACTION */}
      <section className="bg-molecular-dark py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Be Part of the Scientific Conversation.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#EAF4EC]/90 sm:text-lg">
            Whether you&apos;re exploring bioinformatics for the first time or
            already building your knowledge in the field, there&apos;s always
            something new to discover through our sessions, workshops, and
            university network.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/events"
              className="btn-clay-secondary px-8 py-4 text-base"
            >
              Explore Upcoming Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="btn-clay-primary px-8 py-4 text-base"
            >
              Contact Us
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
