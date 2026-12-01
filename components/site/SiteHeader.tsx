"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavBody,
  Navbar,
  NavbarButton,
  NavbarLogo,
} from "@/components/ui/resizable-navbar";
import { cn } from "@/lib/utils";
import { SERVICE_LINKS, SITE } from "@/lib/site";
import { IconChevron, IconPhone } from "./icons";

const MOBILE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Contact" },
] as const;

/** Format for readable contact: +91 91182 63492 */
function formatPhoneArc(phone: string) {
  const raw = phone.replace(/[^\d+]/g, "");
  if (raw.startsWith("+91") && raw.length >= 13) {
    return `+91 ${raw.slice(3, 8)} ${raw.slice(8, 13)}`;
  }
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  return phone.trim();
}

function PhoneReveal({
  phone,
  href,
  open,
  onOpenChange,
}: {
  phone: string;
  href: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const display = formatPhoneArc(phone);
  const chars = Array.from(display);
  // Weighted slots so spaces become real gaps (reads like a phone number)
  const weights = chars.map((c) => (c === " " ? 0.45 : 1));
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) onOpenChange(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  const countryEnd = display.indexOf(" ");
  const lineY = -52;
  const lineWidth = 128;
  const pillW = 152;
  const pillH = 36;

  let walked = 0;
  const placed = chars.map((char, i) => {
    const mid = walked + weights[i]! / 2;
    walked += weights[i]!;
    const t = totalWeight <= 0 ? 0.5 : mid / totalWeight;
    return {
      char,
      i,
      // Straight horizontal line above the icon (same stagger motion)
      x: -lineWidth / 2 + t * lineWidth,
      y: lineY,
      isGap: char === " ",
      isCountry: countryEnd === -1 ? false : i < countryEnd,
    };
  });

  return (
    <div ref={rootRef} className="relative hidden xl:block">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={open ? "Phone number shown" : "Show phone number"}
        onClick={() => onOpenChange(!open)}
        className={cn(
          "relative z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/[0.06] text-neutral-200 transition-colors duration-300 hover:bg-white/[0.1] hover:text-white",
          open && "bg-white/[0.12] text-white",
        )}
      >
        <IconPhone className="h-4 w-4" />
      </button>

      <div
        role="dialog"
        aria-label={display}
        aria-hidden={!open}
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
      >
        {/* mild pill — same center as the digit line */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute left-0 top-0 rounded-full bg-[#1a1a22]/80 shadow-[0_10px_28px_rgba(0,0,0,0.4)] backdrop-blur-md transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "opacity-100" : "opacity-0",
          )}
          style={{
            width: pillW,
            height: pillH,
            transform: open
              ? `translate(${-pillW / 2}px, ${lineY - pillH / 2}px) scale(1)`
              : `translate(${-pillW / 2}px, ${-pillH / 2}px) scale(0.9)`,
          }}
        />

        <a
          href={href}
          tabIndex={open ? 0 : -1}
          className={cn("relative block h-0 w-0", open && "pointer-events-auto")}
          aria-label={`Call ${display}`}
        >
          {placed.map(({ char, i, x, y, isGap, isCountry }) => {
            if (isGap) return null;
            return (
              <span
                key={`${char}-${i}`}
                aria-hidden="true"
                className={cn(
                  "absolute left-0 top-0 flex h-5 w-4 items-center justify-center font-semibold tabular-nums transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isCountry ? "text-[11px] text-[#C9A0C0]" : "text-[12px] text-white",
                  open ? "opacity-100 blur-0" : "pointer-events-none opacity-0 blur-[2px]",
                )}
                style={{
                  textShadow: "0 1px 8px rgba(0,0,0,0.65)",
                  // center each glyph on the shared line (matches pill center)
                  transform: open
                    ? `translate(${x - 8}px, ${y - 10}px) scale(1)`
                    : "translate(-8px, -10px) scale(0.55)",
                  transitionDelay: open ? `${70 + i * 32}ms` : `${(chars.length - i) * 16}ms`,
                }}
              >
                {char}
              </span>
            );
          })}
        </a>
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <Navbar forceShow={open || servicesOpen || phoneOpen}>
      <NavBody>
        <NavbarLogo label={SITE.shortName} src="/logo.png" />

        <nav
          className="flex min-w-0 flex-1 items-center justify-center gap-0.5 text-sm font-medium"
          aria-label="Primary"
        >
          <Link
            href="/"
            className="relative shrink-0 rounded-full px-3 py-2 text-neutral-200 transition duration-200 hover:bg-white/10 hover:text-white"
          >
            Home
          </Link>
          <Link
            href="/#about"
            className="relative shrink-0 rounded-full px-3 py-2 text-neutral-200 transition duration-200 hover:bg-white/10 hover:text-white"
          >
            About
          </Link>

          <div className="relative shrink-0">
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-2 text-neutral-200 transition duration-200 hover:bg-white/10 hover:text-white"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
              onBlur={(e) => {
                if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                  setServicesOpen(false);
                }
              }}
            >
              Services
              <IconChevron
                className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>
            {servicesOpen ? (
              <div className="absolute left-1/2 top-full z-50 mt-3 w-64 -translate-x-1/2 rounded-2xl bg-[#17171f]/95 py-2 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <Link
                  href="/#services"
                  className="block cursor-pointer px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                  onClick={() => setServicesOpen(false)}
                >
                  All services
                </Link>
                <div className="my-1 border-t border-white/10" />
                {SERVICE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block cursor-pointer px-4 py-2 text-sm text-neutral-300 hover:bg-white/10 hover:text-white"
                    onClick={() => setServicesOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <Link
            href="/#contact"
            className="relative shrink-0 rounded-full px-3 py-2 text-neutral-200 transition duration-200 hover:bg-white/10 hover:text-white"
          >
            Contact
          </Link>
        </nav>

        <div className="relative z-20 flex shrink-0 items-center gap-2">
          <PhoneReveal
            phone={SITE.phone}
            href={SITE.phoneHref}
            open={phoneOpen}
            onOpenChange={setPhoneOpen}
          />
          <NavbarButton href="/#contact" variant="primary" className="whitespace-nowrap px-4">
            Get in touch
          </NavbarButton>
        </div>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo label={SITE.shortName} src="/logo.png" onClick={() => setOpen(false)} />
          <MobileNavToggle isOpen={open} onClick={() => setOpen((v) => !v)} />
        </MobileNavHeader>

        <MobileNavMenu isOpen={open}>
          {MOBILE_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-neutral-300 hover:text-white"
              onClick={() => setOpen(false)}
            >
              <span className="block text-sm font-medium">{item.label}</span>
            </Link>
          ))}

          <p className="pt-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Services
          </p>
          {SERVICE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-neutral-400 hover:text-white"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <div className="flex w-full flex-col gap-3 pt-2">
            <NavbarButton
              href={SITE.phoneHref}
              variant="secondary"
              className="inline-flex items-center justify-center gap-2"
              onClick={() => setOpen(false)}
            >
              <IconPhone className="h-4 w-4" />
              {SITE.phone}
            </NavbarButton>
            <NavbarButton href="/#contact" variant="primary" onClick={() => setOpen(false)}>
              Get in touch
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
