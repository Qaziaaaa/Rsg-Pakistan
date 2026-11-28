import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getSiteSettings } from "@/lib/data";
import { DEFAULT_SITE_SETTINGS } from "@/lib/sample-data";

async function PublicShell({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <>
      <Navbar joinCommunityUrl={settings.joinCommunityUrl} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </>
  );
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <>
          <header className="sticky top-0 z-40 h-[69px] border-b border-[#087A35]/12 bg-white/95" />
          <main className="flex-1">{children}</main>
          <Footer settings={DEFAULT_SITE_SETTINGS} />
        </>
      }
    >
      <PublicShell>{children}</PublicShell>
    </Suspense>
  );
}
