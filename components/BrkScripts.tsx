"use client";

import { useEffect } from "react";
import { loadRawScript } from "@/lib/loadRawScript";

export default function BrkScripts() {
  useEffect(() => {
    let cancelled = false;

    async function boot() {
      // Absolute prefix so Berserk lazy CSS/JS resolve from site root
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).brk = { ...(window as any).brk, shorcodesurl: "/" };

      await loadRawScript("js/scripts.min.js");
      if (cancelled) return;
      window.dispatchEvent(new Event("resize"));
    }

    boot().catch((error) => {
      console.error("[BrkScripts]", error);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
