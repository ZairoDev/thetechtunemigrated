"use client";

import { useEffect, useState, type FormEvent } from "react";
import { paths } from "@/lib/home-content";
import { SITE } from "@/lib/site";

type ContactFormProps = {
  accent?: "cta" | "mauve";
};

export default function ContactForm({ accent = "cta" }: ContactFormProps) {
  const mauve = accent === "mauve";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  useEffect(() => {
    function applyNeed(value: string) {
      setNeed(value);
      setStatus("idle");
    }

    function fromHash() {
      const hash = window.location.hash;
      if (!hash.startsWith("#contact")) return;
      const query = hash.includes("?") ? hash.slice(hash.indexOf("?") + 1) : "";
      const params = new URLSearchParams(query);
      const value = params.get("need");
      if (value) applyNeed(value);
    }

    function onCustom(e: Event) {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) applyNeed(detail);
    }

    fromHash();
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("techtune:need", onCustom);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener("techtune:need", onCustom);
    };
  }, []);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry: ${need || "General"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nNeed: ${need || "Not specified"}\n\n${message}`,
    );
    window.location.href = `${SITE.emailHref}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 border border-white/15 bg-white/5 p-6 sm:p-8">
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-300">I need help with</p>
        <div className="flex flex-wrap gap-2">
          {paths.map((path) => {
            const selected = need === path.service;
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => setNeed(path.service)}
                className={`cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  selected
                    ? mauve
                      ? "border-[#B85AA8] bg-[#B85AA8] text-white"
                      : "border-cta bg-cta text-white"
                    : "border-white/25 text-slate-200 hover:border-white hover:text-white"
                }`}
              >
                {path.label}
              </button>
            );
          })}
        </div>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-300">Name</span>
        <input
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-white/20 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white focus:outline-none"
          placeholder="Your name"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-300">Email</span>
        <input
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-white/20 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white focus:outline-none"
          placeholder="you@company.com"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-300">
          Project details
        </span>
        <textarea
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border border-white/20 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white focus:outline-none"
          placeholder="Timeline, goals, links…"
        />
      </label>
      {need ? (
        <p className="text-xs text-slate-300">
          Selected: <span className="font-medium text-white">{need}</span>
        </p>
      ) : null}
      <button
        type="submit"
        className={`w-full cursor-pointer border px-4 py-3 text-sm font-medium text-white transition-colors duration-200 ${
          mauve
            ? "border-[#B85AA8] bg-[#B85AA8] hover:bg-[#C96BB9]"
            : "border-cta bg-cta hover:bg-cta-hover"
        }`}
      >
        {status === "sent" ? "Opening your email…" : "Send message"}
      </button>
      <p className="text-xs text-slate-400">
        Or call{" "}
        <a href={SITE.phoneHref} className="cursor-pointer text-white underline-offset-2 hover:underline">
          {SITE.phone}
        </a>
      </p>
    </form>
  );
}
