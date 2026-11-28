"use client";

import { useEffect, useState } from "react";
import { Save, CheckCircle2, AlertCircle } from "lucide-react";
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

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111111]">
          Website Settings
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Configure organization contact email, joining link, social media
          channels, and footer information.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#087A35]/15 bg-white p-6 shadow-xs space-y-5"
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
    </div>
  );
}
