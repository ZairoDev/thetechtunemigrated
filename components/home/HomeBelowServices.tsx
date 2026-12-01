"use client";

import Link from "next/link";
import { IconArrow, IconCart, IconHome, IconPen, IconUsers } from "@/components/site/icons";
import { marketing, solutions } from "@/lib/home-content";
import { SITE } from "@/lib/site";
import ContactForm from "./ContactForm";
import FaqAccordion from "./FaqAccordion";
import ReviewsCarousel from "./ReviewsCarousel";
import SectionEnter from "./SectionEnter";
import SiteFooterThemed from "./SiteFooterThemed";

const solutionIcons = [IconUsers, IconCart, IconHome, IconPen];

/**
 * Solutions → Footer — graphite + mauve theme, viewport enter like About / Services.
 * Structure kept; color + motion only.
 */
export default function HomeBelowServices() {
  return (
    <div className="tt-home-rest">
      <SectionEnter stagger=".tt-rest-card" className="border-t border-white/10 bg-[#06070a]">
        <section id="solutions" aria-label="Solutions" className="section-enter mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#E2C8DC]">Solutions</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Products and verticals we ship
            </h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {solutions.map((item, index) => {
              const Icon = solutionIcons[index] ?? IconPen;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="tt-rest-card group cursor-pointer border border-white/12 bg-white/[0.03] p-6 transition-colors duration-200 hover:border-[#B85AA8]/50 hover:bg-white/[0.06] sm:p-8"
                >
                  <Icon className="h-6 w-6 text-[#B85AA8] transition-colors duration-200 group-hover:text-[#E2C8DC]" />
                  <h3 className="mt-5 text-xl font-semibold text-white group-hover:text-[#E2C8DC]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{item.body}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/90">
                    Read more{" "}
                    <IconArrow className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </SectionEnter>

      <SectionEnter stagger=".tt-rest-card" className="bg-[#08080a]">
        <section aria-label="Digital marketing" className="section-enter mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#E2C8DC]">Growth</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Digital marketing services
            </h2>
            <p className="mt-4 text-white/65">
              Certified marketers who plan channels that bring the right audience — not just more noise.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {marketing.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="tt-rest-card group cursor-pointer border border-white/12 bg-white/[0.03] p-6 transition-colors duration-200 hover:border-[#B85AA8]/50 hover:bg-white/[0.06]"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-white group-hover:text-[#E2C8DC]">{item.title}</h3>
                  {"soon" in item && item.soon ? (
                    <span className="text-xs font-medium uppercase tracking-wide text-white/45">Soon</span>
                  ) : (
                    <IconArrow className="h-4 w-4 shrink-0 text-white/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                  )}
                </div>
                <p className="mt-3 text-sm text-white/65">{item.body}</p>
              </Link>
            ))}
          </div>
        </section>
      </SectionEnter>

      <SectionEnter className="border-t border-white/10 bg-[#06070a]">
        <div className="section-enter">
          <ReviewsCarousel tone="dark" />
        </div>
      </SectionEnter>

      <SectionEnter className="bg-[#08080a]">
        <section id="faq" aria-label="FAQ" className="section-enter mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#E2C8DC]">FAQ</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Common questions before you reach out
              </h2>
              <p className="mt-4 text-white/65">
                Still unsure? Open a question, then jump to contact when you are ready.
              </p>
              <Link
                href="/#contact"
                className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-white/40 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:border-white hover:bg-white/5"
              >
                Talk to us
                <IconArrow className="h-4 w-4 shrink-0" />
              </Link>
            </div>
            <FaqAccordion tone="dark" />
          </div>
        </section>
      </SectionEnter>

      <SectionEnter className="border-t border-white/10 bg-[#06070a]">
        <section id="contact" aria-label="Contact" className="section-enter mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#C4A4C8]">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Tell us what you need next.
              </h2>
              <p className="mt-4 max-w-md text-white/65">
                Choose a need, add a few details, and we will reply with a clear path for design,
                development or marketing work.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-white/80">
                <li>
                  <a href={SITE.phoneHref} className="cursor-pointer hover:text-white">
                    {SITE.phone}
                  </a>
                </li>
                <li>
                  <a href={SITE.emailHref} className="cursor-pointer hover:text-white">
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="cursor-pointer hover:text-white"
                  >
                    {SITE.address}
                  </a>
                </li>
              </ul>
            </div>
            <ContactForm accent="mauve" />
          </div>
        </section>
      </SectionEnter>

      <SectionEnter>
        <div className="section-enter">
          <SiteFooterThemed />
        </div>
      </SectionEnter>
    </div>
  );
}
