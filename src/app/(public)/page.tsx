import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Users,
  Sprout,
  ArrowRight,
  Calendar,
} from "lucide-react";
import {
  getPublishedBlogs,
  getGalleryImages,
  getSiteSettings,
  getUpcomingEvents,
} from "@/lib/data";
import { EventCard } from "@/components/EventCard";
import { BlogCard } from "@/components/BlogCard";
import { MotionReveal } from "@/components/MotionReveal";

async function HomeDynamicSections() {
  const [upcomingEvents, blogsRes, galleryRes, settings] =
    await Promise.all([
      getUpcomingEvents(3),
      getPublishedBlogs({ limit: 3 }),
      getGalleryImages({ limit: 6 }),
      getSiteSettings(),
    ]);

  const latestBlogs = blogsRes.blogs;
  const activityImages = galleryRes.images;
  const isExternalJoin = settings.joinCommunityUrl.startsWith("http");

  return (
    <>
      {/* SECTION 1: HERO */}
      <section className="bg-molecular-pattern relative overflow-hidden border-b border-[#087A35]/10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-22 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#087A35]/20 bg-white px-4 py-1.5 text-xs font-bold tracking-widest text-[#087A35] uppercase shadow-xs">
              {settings.organizationTagline || "iCB REGIONAL STUDENT GROUP | PAKISTAN"}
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

      {/* CORE LEADERSHIP SECTION */}
      <section className="bg-white border-t border-[#087A35]/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#087A35] uppercase">
                Core Leadership
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                The People Behind RSG Pakistan
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6B7280] sm:text-lg">
                Guided by academic mentorship and dedicated student leadership
                building Pakistan&apos;s computational biology community.
              </p>
            </div>
            <Link href="/about#team" className="btn-clay-secondary shrink-0 px-5 py-3 text-sm">
              Meet the Full Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Dr. Safee Ullah Chaudhary",
                role: "Faculty Advisor",
                affiliation: "Associate Professor at LUMS",
                image: "/team/placeholder.svg",
              },
              {
                name: "Javaria Bahadur",
                role: "President",
                affiliation: "Virtual University of Pakistan",
                image: "/team/javaria.jpg",
              },
              {
                name: "Hadia Afzal",
                role: "General Secretary",
                affiliation: "NUST Islamabad",
                image: "/team/hadia.jpg",
              },
            ].map((leader) => (
              <div
                key={leader.name}
                className="clay-card flex items-center gap-5 rounded-2xl border border-[#087A35]/15 bg-[#F7F9F7] p-6 hover:bg-[#EAF4EC]/50"
              >
                <Image
                  src={leader.image}
                  alt={leader.name}
                  width={80}
                  height={80}
                  className="h-20 w-20 shrink-0 rounded-full border-2 border-[#087A35]/20 bg-white object-cover"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-wider text-[#087A35] uppercase">
                    {leader.role}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#111111]">
                    {leader.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6B7280]">
                    {leader.affiliation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE LEADERSHIP SECTION */}
      <section className="bg-white border-t border-[#087A35]/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#087A35] uppercase">
                Core Leadership
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                The People Behind RSG Pakistan
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6B7280] sm:text-lg">
                Guided by academic mentorship and dedicated student leadership
                building Pakistan&apos;s computational biology community.
              </p>
            </div>
            <Link href="/about#team" className="btn-clay-secondary shrink-0 px-5 py-3 text-sm">
              Meet the Full Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Dr. Safee Ullah Chaudhary",
                role: "Faculty Advisor",
                affiliation: "Associate Professor at LUMS",
                image: "/team/placeholder.svg",
              },
              {
                name: "Javaria Bahadur",
                role: "President",
                affiliation: "Virtual University of Pakistan",
                image: "/team/javaria.jpg",
              },
              {
                name: "Hadia Afzal",
                role: "General Secretary",
                affiliation: "NUST Islamabad",
                image: "/team/hadia.jpg",
              },
            ].map((leader) => (
              <div
                key={leader.name}
                className="clay-card flex items-center gap-5 rounded-2xl border border-[#087A35]/15 bg-[#F7F9F7] p-6 hover:bg-[#EAF4EC]/50"
              >
                <Image
                  src={leader.image}
                  alt={leader.name}
                  width={80}
                  height={80}
                  className="h-20 w-20 shrink-0 rounded-full border-2 border-[#087A35]/20 bg-white object-cover"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-wider text-[#087A35] uppercase">
                    {leader.role}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#111111]">
                    {leader.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6B7280]">
                    {leader.affiliation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: COMMUNITY CALL TO ACTION */}
      <section className="bg-molecular-dark py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Be Part of the Scientific Conversation.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#EAF4EC]/90 sm:text-lg">
            Whether you&apos;re exploring bioinformatics for the first time or
            already building your knowledge in the field, there&apos;s always
            something new to discover. Connect with a community that values
            curiosity, learning, and collaboration.
          </p>
          <div className="mt-9 flex justify-center">
            {isExternalJoin ? (
              <a
                href={settings.joinCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-clay-secondary px-8 py-4 text-base"
              >
                Join Our Community
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href={settings.joinCommunityUrl || "/contact"}
                className="btn-clay-secondary px-8 py-4 text-base"
              >
                Join Our Community
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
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
