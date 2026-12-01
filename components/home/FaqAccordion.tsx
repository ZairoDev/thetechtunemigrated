"use client";

import { useState } from "react";
import { faqs } from "@/lib/home-content";
import { IconChevron } from "@/components/site/icons";

type FaqAccordionProps = {
  tone?: "light" | "dark";
};

export default function FaqAccordion({ tone = "light" }: FaqAccordionProps) {
  const [open, setOpen] = useState(0);
  const dark = tone === "dark";

  return (
    <div
      className={`mt-0 divide-y border ${
        dark ? "divide-white/10 border-white/12 bg-white/[0.03]" : "mt-10 divide-border border-border bg-white"
      }`}
    >
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 ${
                dark ? "hover:bg-white/[0.05]" : "hover:bg-surface"
              }`}
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span className={`text-base font-medium ${dark ? "text-white" : "text-ink"}`}>
                {item.q}
              </span>
              <IconChevron
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                } ${dark ? "text-[#E2C8DC]" : "text-muted"}`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`px-5 pb-5 text-sm leading-relaxed ${
                    dark ? "text-white/65" : "text-muted"
                  }`}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
