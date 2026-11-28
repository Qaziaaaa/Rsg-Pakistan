"use client";

import { useState, useRef } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const name = el.name;
    if (!el.validity.valid) {
      let msg = el.validationMessage;
      if (name === "name") msg = "Please enter your full name (at least 2 characters).";
      if (name === "email") msg = "Enter an email address in the format you@example.com.";
      if (name === "subject") msg = "Please enter a subject (at least 3 characters).";
      if (name === "message") msg = "Please enter a message of at least 10 characters.";
      el.setAttribute("aria-invalid", "true");
      setErrors((prev) => ({ ...prev, [name]: msg }));
      return false;
    }
    el.setAttribute("aria-invalid", "false");
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    return true;
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (e.target.value.length > 0 || e.target.hasAttribute("data-touched")) {
      validateField(e.target);
    }
  };

  const handleInput = (
    e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const el = e.currentTarget;
    el.setAttribute("data-touched", "true");
    if (errors[el.name] && el.validity.valid) {
      el.setAttribute("aria-invalid", "false");
      setErrors((prev) => {
        const next = { ...prev };
        delete next[el.name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);
    const form = e.currentTarget;

    const controls = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        "input[name]:not([name='website']), textarea[name]"
      )
    );

    let firstInvalid: HTMLInputElement | HTMLTextAreaElement | null = null;
    for (const control of controls) {
      control.setAttribute("data-touched", "true");
      const ok = validateField(control);
      if (!ok && !firstInvalid) {
        firstInvalid = control;
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData(form);
      const payload = {
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        subject: String(formData.get("subject") || ""),
        message: String(formData.get("message") || ""),
        website: String(formData.get("website") || ""),
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Unable to send your message. Please try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        text: data.message || "Thank you! Your message has been sent.",
      });
      form.reset();
      controls.forEach((c) => {
        c.setAttribute("aria-invalid", "false");
        c.removeAttribute("data-touched");
      });
      setErrors({});
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="rounded-2xl border border-[#087A35]/15 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 id="contact-form-heading" className="text-2xl font-bold text-[#111111]">
        Send Us a Message
      </h2>
      <p className="mt-1.5 text-sm text-[#6B7280]">
        Fields marked with <span className="text-[#b91c1c]">*</span> are required.
      </p>

      {/* Honeypot anti-spam field */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#111111]"
          >
            Full Name <span aria-hidden="true" className="text-[#b91c1c]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            enterKeyHint="next"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            onBlur={handleBlur}
            onInput={handleInput}
            className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-4 py-3 text-[#111111]"
            placeholder="Your full name"
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-sm text-[#b91c1c]">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#111111]"
          >
            Email Address <span aria-hidden="true" className="text-[#b91c1c]">*</span>
          </label>
          <span id="contact-email-hint" className="mt-0.5 block text-xs text-[#6B7280]">
            Format: you@example.com
          </span>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={
              errors.email
                ? "contact-email-hint contact-email-error"
                : "contact-email-hint"
            }
            onBlur={handleBlur}
            onInput={handleInput}
            className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-4 py-3 text-[#111111]"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-sm text-[#b91c1c]">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-semibold text-[#111111]"
          >
            Subject <span aria-hidden="true" className="text-[#b91c1c]">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            minLength={3}
            maxLength={180}
            enterKeyHint="next"
            aria-invalid={errors.subject ? "true" : "false"}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            onBlur={handleBlur}
            onInput={handleInput}
            className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-4 py-3 text-[#111111]"
            placeholder="Collaboration, event inquiry, or general question"
          />
          {errors.subject && (
            <p id="contact-subject-error" className="mt-1.5 flex items-center gap-1.5 text-sm text-[#b91c1c]">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#111111]"
          >
            Message <span aria-hidden="true" className="text-[#b91c1c]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            minLength={10}
            maxLength={4000}
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            onBlur={handleBlur}
            onInput={handleInput}
            className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-4 py-3 text-[#111111]"
            placeholder="Write your message here..."
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-sm text-[#b91c1c]">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {status && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-6 flex items-start gap-2.5 rounded-xl border p-4 text-sm font-medium ${
            status.type === "success"
              ? "border-[#087A35]/30 bg-[#EAF4EC] text-[#064421]"
              : "border-[#b91c1c]/30 bg-[#fef2f2] text-[#b91c1c]"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#087A35]" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <div className="mt-7">
        <button
          type="submit"
          disabled={submitting}
          className="btn-clay-primary w-full px-6 py-3.5 text-sm sm:w-auto sm:text-base disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {submitting ? "Sending..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}
