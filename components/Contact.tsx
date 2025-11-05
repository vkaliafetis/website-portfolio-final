"use client";

import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="space-y-6" data-id="contact-form">
      <h2 className="text-2xl md:text-3xl text-[#f2e9dd] tracking-tight">
        Contact
      </h2>
      <p className="text-[#c0b6a8] max-w-xl">
        Send me a note. The form here can be wired to Resend / Vercel functions.
        Until then, it will just simulate success. Or email:
        <span className="ml-2 text-[#f2e9dd]">hello@vankaliafetis.com</span>
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
        className="space-y-4 max-w-lg"
      >
        <div>
          <label className="block text-xs uppercase text-[#c0b6a8] mb-1">
            Name
          </label>
          <input
            type="text"
            className="w-full rounded-lg bg-[#0b0a09] border border-[#1f1c19] px-3 py-2 text-[#f2e9dd]"
            required
          />
        </div>
        <div>
          <label className="block text-xs uppercase text-[#c0b6a8] mb-1">
            Email
          </label>
          <input
            type="email"
            className="w-full rounded-lg bg-[#0b0a09] border border-[#1f1c19] px-3 py-2 text-[#f2e9dd]"
            required
          />
        </div>
        <div>
          <label className="block text-xs uppercase text-[#c0b6a8] mb-1">
            Message
          </label>
          <textarea
            className="w-full rounded-lg bg-[#0b0a09] border border-[#1f1c19] px-3 py-2 text-[#f2e9dd] h-28"
            required
          />
        </div>
        <button
          type="submit"
          className="px-8 py-3 rounded-full border border-[#d97b1a] text-[#f2e9dd] uppercase tracking-[0.25em] text-xs hover:bg-[#d97b1a] hover:text-black transition"
        >
          Send
        </button>
        {sent && (
          <p className="text-xs text-[#c0b6a8] mt-2">
            Message sent. Replace this with real email logic.
          </p>
        )}
      </form>
    </div>
  );
}
