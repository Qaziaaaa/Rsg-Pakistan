import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe, GraduationCap, MapPin } from "lucide-react";
import { ChapterImage } from "@/components/ChapterImage";
import { UNIVERSITY_CHAPTERS } from "@/lib/chapters";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About ISCB-SC RSG Pakistan: our affiliation with the ISCB Student Council, mission, vision, activities, and leadership team.",
};

const CORE_PILLARS = [
  {
    number: "01",
    title: "Hands-On Training & Educational Sessions",
    summary:
      "Practical workshops and guided sessions in Python, R, sequence analysis, and real bioinformatics tools designed for students across biology and computing.",
  },
  {
    number: "02",
    title: "Research Exposure & Scientific Engagement",
    summary:
      "Seminars, journal discussions, and real-world biological data projects that help students explore genomics, structural biology, and computational research.",
  },
  {
    number: "03",
    title: "Mentorship & Global Networking",
    summary:
      "As an official regional group of the ISCB Student Council, we connect Pakistani students with researchers, mentors, and an international bioinformatics network.",
  },
  {
    number: "04",
    title: "Hackathons & Community Collaboration",
    summary:
      "Collaborative challenges, awareness sessions, and student-led initiatives that sharpen problem-solving and bring emerging computational biologists together.",
  },
];

const CORE_TEAM = [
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
];

const STEERING_COMMITTEE = [
  {
    name: "Haseeb Manzoor",
    affiliation: "University of Trento",
    image: "/team/manzoor.jpg",
  },
  {
    name: "Arsalan Riaz",
    affiliation: "RMI.CECOS",
    image: "/team/placeholder.svg",
  },
];

const CABINET_2026 = [
  { name: "Uzair Khan", role: "Expert Network Unit Head", image: "/team/uzair.jpg" },
  { name: "Ahmed Hasan", role: "ENU Head / Research Team Co-Lead", image: "/team/ahmed.png" },
  { name: "Ayesha Umar", role: "Wing Establishment Unit Head", image: "/team/ayesha.jpg" },
  { name: "Javaria Bahadur", role: "Research Committee Lead", image: "/team/javaria.jpg" },
  { name: "Laiba Mohsin Mir", role: "Content Committee Lead", image: "/team/laiba.jpg" },
  { name: "Tayyba Usman", role: "Graphics Committee Lead", image: "/team/tayyba.png" },
  { name: "Amina Ilyas", role: "Social Media Committee Lead", image: "/team/amina.jpg" },
  { name: "Sami ur Rehman", role: "Outreach Committee Lead", image: "/team/sami.jpg" },
  { name: "Mehreen Fatima", role: "Webinar Committee Lead", image: "/team/mehreen.png" },
  { name: "Raja M Abubakar", role: "Workshop Committee Lead", image: "/team/abubakar.png" },
  { name: "Faran Alam", role: "Web Developer", image: "/team/faran.jpg" },
  { name: "Muhammad Zaman", role: "Finance Committee Lead", image: "/team/zaman.png" },
  { name: "Rehan Arshad", role: "International Representative", image: "/team/placeholder.svg" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Consistent Inner-Page Hero */}
      <section className="bg-molecular-pattern border-b border-[#087A35]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#087A35]/20 bg-white px-4 py-1.5 text-xs font-bold tracking-widest text-[#087A35] uppercase">
            ISCB-SC RSG Pakistan
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
            About ISCB-SC RSG Pakistan
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B7280] sm:text-lg">
            Affiliated with the International Society for Computational Biology
            (ISCB) Student Council, ISCB-SC RSG Pakistan is a student-led
            community bridging biology, computing, and collaborative scientific
            discovery.
          </p>
        </div>
      </section>

      {/* Wide Editorial Photographic Banner */}
      <section className="bg-white pt-14 pb-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[16/9] max-h-[480px] w-full overflow-hidden rounded-3xl border border-[#087A35]/15 bg-[#EAF4EC] shadow-lg">
            <Image
              src="/about-collaboration.jpg"
              alt="Pakistani university students collaborating on bioinformatics sequence analysis"
              fill
              sizes="(max-width: 1280px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission, Vision & Global Network */}
      <section className="border-t border-[#087A35]/10 bg-[#F7F9F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div className="border-l-2 border-[#087A35] pl-6 sm:pl-8">
              <p className="text-xs font-bold tracking-widest text-[#087A35] uppercase">
                Our Mission
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[#111111] sm:text-3xl">
                Equipping students with practical skills and scientific community.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6B7280]">
                To provide a collaborative platform for students across Pakistan
                to learn, share knowledge, and build foundational skills in
                bioinformatics and computational biology through workshops,
                seminars, and hands-on training.
              </p>
            </div>

            <div className="border-l-2 border-[#064421] pl-6 sm:pl-8">
              <p className="text-xs font-bold tracking-widest text-[#064421] uppercase">
                Our Vision
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[#111111] sm:text-3xl">
                Bridging academia, research, and global scientific impact.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6B7280]">
                To foster an inclusive, active network of emerging
                bioinformaticians across Pakistan who can engage with global
                research opportunities and contribute meaningfully to life
                science discovery.
              </p>
            </div>
          </div>

          {/* Global ISCB Student Council Callout */}
          <div className="mt-16 flex flex-col justify-between gap-6 rounded-2xl border border-[#087A35]/15 bg-white p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#087A35]">
                <Globe className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#111111]">
                  Part of the Global ISCB Student Council Network
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#6B7280]">
                  As an official regional group of ISCB&apos;s Student Council,
                  we connect local student talent with international mentorship,
                  symposia, and a worldwide community of computational biologists.
                </p>
              </div>
            </div>
            <Link
              href="/events"
              className="btn-clay-secondary shrink-0 px-5 py-3 text-sm"
            >
              Explore Our Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* What We Actually Do */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#087A35]/15 bg-[#EAF4EC] shadow-md">
                <Image
                  src="/images/event-python-workshop.jpg"
                  alt="Students participating in a hands-on bioinformatics workshop and seminar"
                  fill
                  loading="lazy"
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-widest text-[#087A35] uppercase">
                What We Do
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                Learning by doing, together.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6B7280] sm:text-lg">
                From introductory webinars to hands-on Python and R workshops,
                we bridge the gap between classroom biology and real-world
                computational workflows, giving students a supportive space to
                practice tools, analyze biological data, and learn from peers.
              </p>
            </div>
          </div>

          {/* Clean Numbered Index of the 4 Pillars */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-[#064421] uppercase">
              How We Support Students
            </h3>
            <div className="mt-6 divide-y divide-[#087A35]/15 border-y border-[#087A35]/15">
              {CORE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <div className="flex items-baseline gap-4 md:col-span-5">
                    <span className="font-mono text-sm font-bold text-[#087A35]">
                      {pillar.number}
                    </span>
                    <h4 className="text-xl font-bold text-[#111111]">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-sm leading-relaxed text-[#6B7280] sm:text-base md:col-span-7">
                    {pillar.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* University Chapters & Academic Presence */}
      <section
        id="chapters"
        className="section-defer border-t border-[#087A35]/10 bg-[#F7F9F7] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#087A35] uppercase">
              Campus Network
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
              University Chapters Across Pakistan
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6B7280] sm:text-lg">
              Our student chapters and campus representatives connect life
              science and computing students across leading Pakistani
              universities through local sessions and national collaborations.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {UNIVERSITY_CHAPTERS.map((chapter) => (
              <div
                key={chapter.university}
                className="clay-card flex h-full flex-col overflow-hidden rounded-2xl border border-[#087A35]/15 bg-white hover:bg-[#EAF4EC]/40"
              >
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
                      <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#087A35]/20 bg-[#EAF4EC] text-[#087A35]">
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
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & 2026 Cabinet */}
      <section
        id="team"
        className="section-defer bg-molecular-pattern border-t border-[#087A35]/10 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#087A35] uppercase">
              Leadership &amp; Team
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
              The Minds Driving ISCB-SC RSG Pakistan
            </h2>
            <p className="mt-3 text-base text-[#6B7280]">
              Guided by faculty mentorship, our steering committee, and the 2026
              student cabinet.
            </p>
          </div>

          {/* Core Team */}
          <div className="mt-12">
            <h3 className="text-xs font-bold tracking-widest text-[#064421] uppercase">
              Core Team
            </h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-3">
              {CORE_TEAM.map((member) => (
                <div
                  key={member.name}
                  className="clay-card flex items-center gap-4 rounded-2xl border border-[#087A35]/15 bg-white p-6"
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={68}
                    height={68}
                    className="h-17 w-17 shrink-0 rounded-full border-2 border-[#087A35]/20 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-wider text-[#087A35] uppercase">
                      {member.role}
                    </p>
                    <p className="mt-1 text-base font-bold text-[#111111]">
                      {member.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6B7280]">
                      {member.affiliation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Steering Committee + 2026 Cabinet */}
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="text-xs font-bold tracking-widest text-[#064421] uppercase">
                Steering Committee
              </h3>
              <div className="mt-4 divide-y divide-[#087A35]/12 rounded-2xl border border-[#087A35]/15 bg-white px-5">
                {STEERING_COMMITTEE.map((member) => (
                  <div key={member.name} className="flex items-center gap-4 py-4">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={52}
                      height={52}
                      className="h-13 w-13 shrink-0 rounded-full border-2 border-[#087A35]/20 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-[#111111]">{member.name}</p>
                      <p className="text-xs text-[#6B7280]">
                        {member.affiliation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <h3 className="text-xs font-bold tracking-widest text-[#064421] uppercase">
                ISCB-SC RSG Pakistan 2026 Cabinet
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {CABINET_2026.map((member) => (
                  <div
                    key={`${member.name}-${member.role}`}
                    className="clay-card flex items-center gap-3.5 rounded-2xl border border-[#087A35]/15 bg-white p-4"
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded-full border-2 border-[#087A35]/20 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#111111]">
                        {member.name}
                      </p>
                      <p className="truncate text-xs text-[#087A35]">
                        {member.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-molecular-dark py-18 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Want to collaborate or join a committee?
            </h2>
            <p className="mt-2 text-sm text-[#EAF4EC]/85 sm:text-base">
              Reach out to our team or explore upcoming community sessions.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 shrink-0">
            <Link href="/events" className="btn-clay-secondary px-6 py-3 text-sm">
              Explore Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-clay-primary px-6 py-3 text-sm">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
