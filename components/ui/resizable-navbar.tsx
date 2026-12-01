"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type NavbarProps = {
  children: React.ReactNode;
  className?: string;
};

type ToneProps = {
  atTop?: boolean;
};

type NavBodyProps = {
  children: React.ReactNode;
  className?: string;
} & ToneProps;

type NavItemsProps = {
  items: { name: string; link: string }[];
  className?: string;
  onItemClick?: () => void;
};

type MobileNavProps = {
  children: React.ReactNode;
  className?: string;
} & ToneProps;

/* Top-of-page: lifted charcoal (reads on black hero). Scrolled: deeper black. */
const GLASS_TOP = "bg-[#1c1c26]/90 shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-xl";
const GLASS_SCROLLED = "bg-[#0a0a0a]/95 shadow-[0_8px_28px_rgba(0,0,0,0.55)] backdrop-blur-xl";

const TOP_ZONE = 48;
const DIR_DELTA = 8;

type MobileNavHeaderProps = {
  children: React.ReactNode;
  className?: string;
};

type MobileNavMenuProps = {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
};

type NavbarButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "gradient";
  onClick?: () => void;
};

export function Navbar({
  children,
  className,
  forceShow = false,
}: NavbarProps & { forceShow?: boolean }) {
  const [shown, setShown] = useState(true);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    if (forceShow) {
      setShown(true);
      return;
    }

    let lastY = window.scrollY;
    setAtTop(lastY < TOP_ZONE);

    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      const abs = Math.abs(delta);
      lastY = y;

      const nearTop = y < TOP_ZONE;
      setAtTop(nearTop);

      // Always visible at page top
      if (nearTop) {
        setShown(true);
        return;
      }

      if (abs < DIR_DELTA) return;

      // Modern pro: hide while scrolling down, show when scrolling up
      if (delta > 0) {
        setShown(false);
      } else {
        setShown(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [forceShow]);

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 top-10 z-50 w-full px-4 transition-all duration-300 ease-out",
        shown ? "translate-y-0 opacity-100" : "-translate-y-[120%] opacity-0",
        className,
      )}
      aria-hidden={!shown}
    >
      <div className={cn("pointer-events-auto w-full", !shown && "pointer-events-none")}>
        {React.Children.map(children, (child) =>
          React.isValidElement(child)
            ? React.cloneElement(child as React.ReactElement<ToneProps>, { atTop })
            : child,
        )}
      </div>
    </div>
  );
}

export function NavBody({ children, className, atTop = true }: NavBodyProps) {
  return (
    <div
      className={cn(
        "relative z-[60] mx-auto hidden w-full max-w-[720px] flex-row items-center justify-between gap-2 self-start rounded-full px-3 py-2 transition-colors duration-300 lg:flex",
        atTop ? GLASS_TOP : GLASS_SCROLLED,
        className,
      )}
    >
      {children}
    </div>
  );
}

export function NavItems({ items, className, onItemClick }: NavItemsProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-2 text-sm font-medium text-neutral-300 transition duration-200 lg:flex lg:space-x-2",
        className,
      )}
    >
      {items.map((item, idx) => (
        <Link
          key={`link-${idx}`}
          href={item.link}
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative px-4 py-2 text-neutral-300 hover:text-white"
        >
          {hovered === idx ? (
            <span className="absolute inset-0 h-full w-full rounded-full bg-white/10" />
          ) : null}
          <span className="relative z-20">{item.name}</span>
        </Link>
      ))}
    </div>
  );
}

export function MobileNav({ children, className, atTop = true }: MobileNavProps) {
  return (
    <div
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-md flex-col items-center justify-between rounded-[2rem] px-0 py-2 transition-colors duration-300 lg:hidden",
        atTop ? GLASS_TOP : GLASS_SCROLLED,
        className,
      )}
    >
      {children}
    </div>
  );
}

export function MobileNavHeader({ children, className }: MobileNavHeaderProps) {
  return (
    <div className={cn("flex w-full flex-row items-center justify-between px-2", className)}>
      {children}
    </div>
  );
}

export function MobileNavMenu({ children, className, isOpen }: MobileNavMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className={cn(
        "absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-2xl bg-[#17171f]/95 px-4 py-6 shadow-[0_0_24px_rgba(0,0,0,0.45)] backdrop-blur-md",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function MobileNavToggle({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      className="inline-flex cursor-pointer items-center justify-center p-2 text-white"
    >
      {isOpen ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 6L6 18" />
          <path d="M6 6l12 12" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </svg>
      )}
    </button>
  );
}

export function NavbarLogo({
  href = "/",
  src = "/logo.png",
  label = "Tech Tune",
  onClick,
}: {
  href?: string;
  src?: string;
  label?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="relative z-20 mr-1 flex shrink-0 items-center px-1 py-0.5"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={label}
        width={168}
        height={48}
        src={src}
        className="h-10 w-auto object-contain sm:h-11"
      />
    </Link>
  );
}

export function NavbarButton({
  href,
  children,
  className,
  variant = "primary",
  onClick,
}: NavbarButtonProps) {
  const variants: Record<NonNullable<NavbarButtonProps["variant"]>, string> = {
    primary:
      "bg-white text-black shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
    secondary: "bg-transparent text-white shadow-none",
    dark: "bg-black text-white shadow-[0_0_24px_rgba(34,_42,_53,_0.06)]",
    gradient: "bg-gradient-to-b from-[#B85AA8] to-[#8B3A7A] text-white shadow-none",
  };

  const classes = cn(
    "relative inline-flex cursor-pointer items-center justify-center rounded-full px-4 py-2 text-center text-sm font-bold transition duration-200 hover:-translate-y-0.5",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
