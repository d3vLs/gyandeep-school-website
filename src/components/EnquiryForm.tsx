"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { schoolData } from "@/data/school";

interface EnquiryFormProps {
  mode: "contact" | "admission";
}

function formatEnquiryText(
  mode: "contact" | "admission",
  payload: {
    name: string;
    phone: string;
    email: string;
    studentClass: string;
    message: string;
  },
  boldWrap = true
) {
  const b = (label: string) => (boldWrap ? `*${label}*` : label);
  const lines =
    mode === "admission"
      ? [
          b(`New Admission Enquiry — ${schoolData.name}`),
          `${b("Parent / Guardian Name:")} ${payload.name}`,
          `${b("Mobile Number:")} ${payload.phone}`,
          `${b("Email:")} ${payload.email || "Not provided"}`,
          `${b("Class Seeking Admission:")} ${payload.studentClass}`,
          `${b("Student Details / Query:")} ${payload.message || "None"}`,
        ]
      : [
          b(`New Contact Message — ${schoolData.name}`),
          `${b("Name:")} ${payload.name}`,
          `${b("Mobile Number:")} ${payload.phone}`,
          `${b("Email:")} ${payload.email || "Not provided"}`,
          `${b("Message:")} ${payload.message}`,
        ];
  return lines.join("\n");
}

export function EnquiryForm({ mode }: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      type: mode,
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      studentClass: String(formData.get("studentClass") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    // Fire-and-forget server log without blocking the synchronous user gesture
    fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});

    const isMobile =
      window.innerWidth < 1024 ||
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      const text = formatEnquiryText(mode, payload, true);
      const whatsappUrl = `${schoolData.contact.whatsappUrl}?text=${encodeURIComponent(
        text
      )}`;
      // Direct synchronous navigation opens WhatsApp app immediately without popup blocking
      window.location.href = whatsappUrl;
    } else {
      const subject =
        mode === "admission"
          ? `Admission Enquiry (${payload.studentClass}) — ${payload.name}`
          : `Contact Enquiry — ${payload.name}`;
      const body = formatEnquiryText(mode, payload, false);
      const gmailUrl = `${schoolData.contact.gmailComposeUrl}&su=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }

    setSubmitted(true);
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {mode === "admission" ? "Parent / Guardian Name *" : "Your Name *"}
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="Enter full name"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Mobile Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            placeholder="+91-XXXXXXXXXX"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>
        {mode === "admission" && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Class Seeking Admission For *
            </label>
            <select
              name="studentClass"
              required
              defaultValue=""
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="" disabled>
                Select class
              </option>
              {[
                "Nursery",
                "LKG",
                "UKG",
                "Class I",
                "Class II",
                "Class III",
                "Class IV",
                "Class V",
                "Class VI",
                "Class VII",
                "Class VIII",
              ].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          {mode === "admission" ? "Student Name & Query" : "Message *"}
        </label>
        <textarea
          name="message"
          rows={4}
          required={mode === "contact"}
          placeholder={
            mode === "admission"
              ? "Mention student's name, age, locality/town, and any questions..."
              : "Write your message or query for the school..."
          }
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
        />
      </div>

      {submitted && (
        <div className="flex items-start gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-800">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            Thank you! Your{" "}
            {mode === "admission" ? "admission enquiry" : "message"} is ready to
            send.
          </span>
        </div>
      )}

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white font-semibold text-sm shadow-sm btn-interactive cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>
          {mode === "admission" ? "Submit Admission Enquiry" : "Send Message"}
        </span>
      </button>
    </form>
  );
}
