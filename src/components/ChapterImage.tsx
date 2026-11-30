"use client";

import { useState } from "react";
import { GraduationCap } from "lucide-react";

export function ChapterImage({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EAF4EC] via-[#d7ecdc] to-[#c2e3ca] p-4 text-center">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#087A35]/20 bg-white/90 text-[#087A35] shadow-xs">
          <GraduationCap className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="text-xs font-bold tracking-wide text-[#064421]">
          {label}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
    />
  );
}
