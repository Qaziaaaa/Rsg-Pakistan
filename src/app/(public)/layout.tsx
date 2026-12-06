import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getSiteSettings } from "@/lib/data";
import { DEFAULT_SITE_SETTINGS } from "@/lib/sample-data";

async function DynamicFooter() {
  const settings = await getSiteSettings();
  return <Footer settings={settings} />;
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense
        fallback={
          <header className="sticky top-0 z-40 h-[69px] border-b border-[#087A35]/12 bg-white/95" />
        }
      >
        <Navbar />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Suspense fallback={<Footer settings={DEFAULT_SITE_SETTINGS} />}>
        <DynamicFooter />
      </Suspense>
    </>
  );
}
