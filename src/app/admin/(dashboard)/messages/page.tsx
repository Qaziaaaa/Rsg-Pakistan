"use client";

import { useEffect, useState } from "react";
import { Mail, MailOpen, Trash2 } from "lucide-react";
import type { ContactMessageDTO } from "@/types";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessageDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/contact")
      .then((res) => res.json())
      .then((data) => {
        if (data.messages) setMessages(data.messages);
      })
      .finally(() => setLoading(false));
  }, []);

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
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    const res = await fetch(`/api/contact/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m._id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111111]">
          Contact Messages
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Review inquiries submitted through the public Contact Us form.
        </p>
      </div>

      <div className="rounded-2xl border border-[#087A35]/12 bg-white shadow-xs divide-y divide-[#EAF4EC]">
        {loading ? (
          <p className="p-6 text-sm text-[#6B7280]">Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#6B7280]">
            No contact messages received yet.
          </p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg._id}
              className={`p-5 transition-colors ${
                msg.isRead ? "bg-white" : "bg-[#EAF4EC]/35"
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1.5">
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

                <div className="flex shrink-0 gap-2">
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
                    onClick={() => handleDelete(msg._id)}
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
    </div>
  );
}
