"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconPhone } from "./icons";
import { SITE } from "@/lib/site";

export default function FloatingCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 480);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 z-40 flex items-center gap-2 transition-all duration-200 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <a
        href={SITE.phoneHref}
        className="inline-flex cursor-pointer items-center gap-2 border border-ink bg-ink px-3 py-2.5 text-sm font-medium text-white hover:bg-ink-soft"
        aria-label={`Call ${SITE.phone}`}
      >
        <IconPhone />
        <span className="hidden sm:inline">Call</span>
      </a>
      <Link
        href="/#contact"
        className="cursor-pointer border border-cta bg-cta px-4 py-2.5 text-sm font-medium text-white hover:bg-cta-hover"
      >
        Get a quote
      </Link>
    </div>
  );
}
