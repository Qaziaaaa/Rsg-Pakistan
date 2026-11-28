"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, Loader2, AlertCircle } from "lucide-react";

export function CloudinaryUploadField({
  label,
  folder,
  value,
  onChange,
  multiple = false,
  onMultiUpload,
}: {
  label: string;
  folder: string;
  value?: { url: string; publicId?: string };
  onChange?: (asset: { url: string; publicId: string }) => void;
  multiple?: boolean;
  onMultiUpload?: (assets: Array<{ url: string; publicId: string }>) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setError(null);
    setUploading(true);

    try {
      const results: Array<{ url: string; publicId: string }> = [];
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", folder);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Upload failed.");
        }
        results.push({ url: data.url, publicId: data.publicId });
      }

      if (multiple && onMultiUpload) {
        onMultiUpload(results);
      } else if (results[0] && onChange) {
        onChange(results[0]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <label className="block text-sm font-semibold text-[#111111]">
        {label}
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <label className="btn-clay-secondary cursor-pointer px-4 py-2.5 text-sm">
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Upload className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{uploading ? "Uploading..." : multiple ? "Upload Images" : "Upload Image"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple={multiple}
            onChange={handleFileChange}
            className="visually-hidden"
          />
        </label>

        {!multiple && onChange && (
          <input
            type="url"
            value={value?.url || ""}
            onChange={(e) =>
              onChange({ url: e.target.value, publicId: value?.publicId || "" })
            }
            placeholder="Or paste an image URL"
            className="form-control flex-1 min-w-[220px] rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2 text-sm"
          />
        )}
      </div>

      {error && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-[#b91c1c]">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}

      {!multiple && value?.url && (
        <div className="relative mt-2 h-36 w-56 overflow-hidden rounded-xl border border-[#087A35]/15 bg-[#EAF4EC]">
          <Image
            src={value.url}
            alt="Uploaded preview"
            fill
            className="object-cover"
          />
        </div>
      )}
    </div>
  );
}
