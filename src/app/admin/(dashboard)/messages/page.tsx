"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  MailOpen,
  Trash2,
  Search,
  Copy,
  Check,
  CheckCircle2,
} from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import type { ContactMessageDTO } from "@/types";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessageDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [search, setSearch] = useState("");
  const [banner, setBanner] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactMessageDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch("/api/contact")
      .then((res) => res.json())
      .then((data) => {
        if (data.messages) setMessages(data.messages);
      })
      .finally(() => setLoading(false));
  }, []);

  const copyEmail = async (msg: ContactMessageDTO) => {
    try {
      await navigator.clipboard.writeText(msg.email);
      setCopiedId(msg._id);
      setBanner(`Copied ${msg.email} to clipboard.`);
      setTimeout(() => {
        setCopiedId((prev) => (prev === msg._id ? null : prev));
      }, 2000);
    } catch {
      setBanner(`Sender email: ${msg.email}`);
    }
  };

  const toggleRead = async (msg: ContactMessageDTO) => {
    const res = await fetch(`/api/contact/${msg._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isRead: !msg.isRead }),
    });
    if (res.ok) {
      setMessages((prev) =>
        prev.map((m) => (m._id === msg._id ? { ...m, isRead: !m.isRead } : m))
      );
      setBanner(
        !msg.isRead ? "Message marked as read." : "Message marked as unread."
      );
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/contact/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m._id !== deleteTarget._id));
        setBanner("Message deleted.");
      }
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const unreadCount = messages.filter((m) => !m.isRead).length;
  const filteredMessages = messages.filter((msg) => {
    const matchesStatus =
      filter === "all"
        ? true
        : filter === "unread"
          ? !msg.isRead
          : msg.isRead;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      msg.name.toLowerCase().includes(q) ||
      msg.email.toLowerCase().includes(q) ||
      msg.subject.toLowerCase().includes(q) ||
      msg.message.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111]">
            Inbox Messages
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Read and reply to inquiries sent from the public Contact Us page.
          </p>
        </div>
        {unreadCount > 0 && (
          <span className="inline-flex items-center self-start rounded-full bg-[#087A35] px-3.5 py-1.5 text-xs font-bold text-white sm:self-auto">
            {unreadCount} Unread
          </span>
        )}
      </div>

      {banner && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-[#087A35]/30 bg-[#EAF4EC] p-3.5 text-sm font-medium text-[#064421]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#087A35]" />
          <span>{banner}</span>
        </div>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#087A35]/12 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by sender, email, or subject..."
            className="w-full rounded-xl border border-[#6B7280]/30 bg-[#F7F9F7] py-2 pr-3 pl-10 text-sm text-[#111111] focus:border-[#087A35] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "unread", "read"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                filter === tab
                  ? "bg-[#087A35] text-white"
                  : "border border-[#087A35]/15 bg-[#F7F9F7] text-[#064421] hover:bg-[#EAF4EC]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#087A35]/12 bg-white shadow-xs divide-y divide-[#EAF4EC]">
        {loading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 animate-pulse rounded-xl bg-[#EAF4EC]/50" />
            ))}
          </div>
        ) : filteredMessages.length === 0 ? (
          <p className="p-10 text-center text-sm text-[#6B7280]">
            {messages.length === 0
              ? "No contact messages received yet."
              : "No messages match your filter."}
          </p>
        ) : (
          filteredMessages.map((msg) => (
            <div
              key={msg._id}
              className={`p-5 transition-colors ${
                msg.isRead ? "bg-white" : "bg-[#EAF4EC]/35"
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                        msg.isRead
                          ? "bg-gray-100 text-gray-600"
                          : "bg-[#087A35] text-white"
                      }`}
                    >
                      {msg.isRead ? "Read" : "Unread"}
                    </span>
                    <h2 className="text-base font-bold text-[#111111]">
                      {msg.subject}
                    </h2>
                  </div>
                  <p className="text-xs font-medium text-[#064421]">
                    From: {msg.name} ({msg.email}) ·{" "}
                    {new Date(msg.createdAt).toLocaleString()}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#111111]/90 whitespace-pre-line">
                    {msg.message}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyEmail(msg)}
                    className="btn-clay-secondary px-3 py-2 text-xs"
                  >
                    {copiedId === msg._id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#087A35]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Email
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleRead(msg)}
                    className="btn-clay-secondary px-3 py-2 text-xs"
                  >
                    {msg.isRead ? (
                      <>
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Mark Unread
                      </>
                    ) : (
                      <>
                        <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        Mark Read
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(msg)}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#b91c1c]/20 bg-[#fef2f2] px-3 py-2 text-xs font-semibold text-[#b91c1c] hover:bg-[#fee2e2] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Message?"
        message={`Delete the message "${deleteTarget?.subject}" from ${deleteTarget?.name}?`}
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
