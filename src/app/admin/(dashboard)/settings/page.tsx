"use client";

import { useEffect, useState } from "react";
import { Save, CheckCircle2, AlertCircle, Globe, Mail, Share2 } from "lucide-react";
import { DEFAULT_SITE_SETTINGS } from "@/lib/sample-data";
import type { SiteSettingsDTO } from "@/types";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettingsDTO>(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Failed to save website settings.",
        });
        return;
      }
      setStatus({
        type: "success",
        text: "Website settings updated successfully.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Network error while saving settings.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-sm text-[#6B7280]">Loading website settings...</p>;
  }

  const activeSocials = Object.entries(settings.socialLinks || {}).filter(
    ([, url]) => Boolean(url && url.trim().length > 0)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111111]">
          Website Settings
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Configure organization contact email, joining link, social media
          channels, and footer information.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-12 xl:items-start">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#087A35]/15 bg-white p-6 shadow-xs space-y-5 xl:col-span-8"
        >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold text-[#111111]">
              Organization Contact Email *
            </label>
            <input
              type="email"
              required
              value={settings.contactEmail}
              onChange={(e) =>
                setSettings({ ...settings, contactEmail: e.target.value })
              }
              className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111111]">
              Community Joining URL *
            </label>
            <input
              type="text"
              required
              value={settings.joinCommunityUrl}
              onChange={(e) =>
                setSettings({ ...settings, joinCommunityUrl: e.target.value })
              }
              placeholder="https://... or /contact"
              className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#111111]">
            Hero Organization Tagline *
          </label>
          <input
            type="text"
            required
            value={settings.organizationTagline}
            onChange={(e) =>
              setSettings({ ...settings, organizationTagline: e.target.value })
            }
            className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#111111]">
            Footer Description *
          </label>
          <textarea
            rows={3}
            required
            value={settings.footerDescription}
            onChange={(e) =>
              setSettings({ ...settings, footerDescription: e.target.value })
            }
            className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="border-t border-[#EAF4EC] pt-5">
          <h2 className="text-base font-bold text-[#111111]">
            Social Media Links
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {(
              [
                ["linkedin", "LinkedIn URL"],
                ["instagram", "Instagram URL"],
                ["twitter", "X / Twitter URL"],
                ["facebook", "Facebook URL"],
                ["youtube", "YouTube URL"],
                ["github", "GitHub URL"],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-[#6B7280] uppercase">
                  {label}
                </label>
                <input
                  type="url"
                  value={settings.socialLinks?.[key] || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      socialLinks: {
                        ...settings.socialLinks,
                        [key]: e.target.value,
                      },
                    })
                  }
                  placeholder="https://..."
                  className="form-control mt-1 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2 text-sm"
                />
              </div>
            ))}
          </div>
        </div>

        {status && (
          <div
            role="status"
            className={`flex items-center gap-2 rounded-xl border p-3.5 text-sm font-medium ${
              status.type === "success"
                ? "border-[#087A35]/30 bg-[#EAF4EC] text-[#064421]"
                : "border-[#b91c1c]/30 bg-[#fef2f2] text-[#b91c1c]"
            }`}
          >
            {status.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-[#087A35]" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <span>{status.text}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="btn-clay-primary px-6 py-3 text-sm disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>

        <aside className="space-y-4 xl:col-span-4">
          <div className="rounded-2xl border border-[#087A35]/15 bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#111111]">
              Live Site Preview
            </h2>
            <div>
              <p className="text-xs font-semibold text-[#6B7280] uppercase">
                Hero Badge
              </p>
              <span className="mt-2 inline-flex rounded-full border border-[#087A35]/20 bg-[#EAF4EC]/60 px-3 py-1 text-xs font-bold tracking-wider text-[#087A35] uppercase">
                {settings.organizationTagline || "ISCB-SC RSG PAKISTAN"}
              </span>
            </div>

            <div className="border-t border-[#EAF4EC] pt-4">
              <p className="text-xs font-semibold text-[#6B7280] uppercase">
                Footer Description
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#111111]/85">
                {settings.footerDescription}
              </p>
            </div>

            <div className="border-t border-[#EAF4EC] pt-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-2 text-[#111111]">
                <Mail className="h-4 w-4 shrink-0 text-[#087A35]" aria-hidden="true" />
                <span className="truncate">{settings.contactEmail}</span>
              </div>
              <div className="flex items-center gap-2 text-[#111111]">
                <Globe className="h-4 w-4 shrink-0 text-[#087A35]" aria-hidden="true" />
                <span className="truncate">{settings.joinCommunityUrl}</span>
              </div>
            </div>

            <div className="border-t border-[#EAF4EC] pt-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] uppercase">
                <Share2 className="h-3.5 w-3.5 text-[#087A35]" aria-hidden="true" />
                Active Social Channels ({activeSocials.length})
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeSocials.length === 0 ? (
                  <span className="text-xs text-[#6B7280]">
                    No social URLs configured.
                  </span>
                ) : (
                  activeSocials.map(([key]) => (
                    <span
                      key={key}
                      className="rounded-lg border border-[#087A35]/15 bg-[#F7F9F7] px-2.5 py-1 text-xs font-semibold capitalize text-[#064421]"
                    >
                      {key}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
