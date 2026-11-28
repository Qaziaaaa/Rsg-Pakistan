import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Globe } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with iCB Regional Student Group Pakistan for collaborations, events, or community inquiries.",
};

async function ContactDetails() {
  const settings = await getSiteSettings();
  const socialEntries = [
    { label: "LinkedIn", url: settings.socialLinks?.linkedin },
    { label: "Instagram", url: settings.socialLinks?.instagram },
    { label: "X / Twitter", url: settings.socialLinks?.twitter },
    { label: "Facebook", url: settings.socialLinks?.facebook },
    { label: "YouTube", url: settings.socialLinks?.youtube },
    { label: "GitHub", url: settings.socialLinks?.github },
  ].filter((item) => Boolean(item.url && item.url.trim().length > 0));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#087A35]/15 bg-[#F7F9F7] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#111111]">
          Organization Information
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
          {settings.footerDescription}
        </p>

        <div className="mt-6 space-y-4 text-sm">
          <div className="flex items-start gap-3">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#087A35]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-semibold text-[#111111]">Contact Email</p>
              <a
                href={`mailto:${settings.contactEmail}`}
                className="text-[#087A35] hover:underline break-all"
              >
                {settings.contactEmail}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#087A35]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-semibold text-[#111111]">Region</p>
              <p className="text-[#6B7280]">
                Pakistan (Nationwide Student Community)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#087A35]">
              <Globe className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-semibold text-[#111111]">Social Channels</p>
              {socialEntries.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {socialEntries.map((item) => (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[#087A35]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#064421] hover:bg-[#EAF4EC]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-0.5 text-xs text-[#6B7280]">
                  Configurable by administrators in Website Settings.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div>
      <section className="bg-molecular-pattern border-b border-[#087A35]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#087A35]/20 bg-white px-4 py-1.5 text-xs font-bold tracking-widest text-[#087A35] uppercase">
            Get in Touch
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
            Let&apos;s Connect and Grow Together.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B7280] sm:text-lg">
            Have a question, want to collaborate, or interested in becoming part
            of our community? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <Suspense
            fallback={
              <div className="h-72 animate-pulse rounded-2xl bg-[#EAF4EC]/50" />
            }
          >
            <ContactDetails />
          </Suspense>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
