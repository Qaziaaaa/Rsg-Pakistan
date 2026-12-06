"use client";

import { useState } from "react";
import Image from "next/image";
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
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      quality={75}
      loading="lazy"
      onError={() => setFailed(true)}
      className="object-cover transition-transform duration-300 hover:scale-[1.03]"
    />
  );
}
