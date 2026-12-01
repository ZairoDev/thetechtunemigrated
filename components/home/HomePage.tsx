import Link from "next/link";
import Button from "@/components/site/Button";
import Section from "@/components/site/Section";
import { CinematicHero } from "@/components/ui/cinematic-landing-hero";
import { IconArrow, IconCart, IconHome, IconPen, IconUsers } from "@/components/site/icons";
import { marketing, solutions } from "@/lib/home-content";
import { SITE } from "@/lib/site";
import AboutSection from "./AboutSection";
import ContactForm from "./ContactForm";
import FaqAccordion from "./FaqAccordion";
import ReviewsCarousel from "./ReviewsCarousel";
import SectionEnter from "./SectionEnter";
import ServiceExplorer from "./ServiceExplorer";

const solutionIcons = [IconUsers, IconCart, IconHome, IconPen];

export default function HomePage() {
  return (
    <>
      <div className="overflow-x-hidden w-full">
        <CinematicHero
          brandName="Tech Tune"
          tagline1="Digital work that looks sharp,"
          tagline2="and runs reliably."
          cardHeading="Build. Launch. Grow."
          cardDescription={
            <>
              <span className="font-semibold text-white">The Tech Tune</span> delivers web design, mobile
              apps, SEO, and content — from first layout to live campaigns that help your business grow.
            </>
          }
          metricValue={120}
          metricLabel="Projects Live"
          ctaHeading="Ready to ship next?"
          ctaDescription={SITE.tagline}
          primaryCtaHref="/#contact"
          primaryCtaLabel="Get in touch"
          secondaryCtaHref="/#services"
          secondaryCtaLabel="Explore services"
        />
      </div>

      <AboutSection />

      <ServiceExplorer />

      <SectionEnter stagger=".tt-rest-card">
        <Section id="solutions" className="section-enter">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-cta">Solutions</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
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
                  className="tt-rest-card group cursor-pointer border border-border bg-white p-6 transition-colors duration-200 hover:border-ink hover:bg-surface sm:p-8"
                >
                  <Icon className="h-6 w-6 text-cta transition-colors duration-200 group-hover:text-ink" />
                  <h3 className="mt-5 text-xl font-semibold text-ink group-hover:text-cta">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
                    Read more{" "}
                    <IconArrow className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Section>
      </SectionEnter>

      <SectionEnter stagger=".tt-rest-card">
        <Section tone="surface" className="section-enter">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-cta">Growth</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Digital marketing services
            </h2>
            <p className="mt-4 text-muted">
              Certified marketers who plan channels that bring the right audience — not just more noise.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {marketing.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="tt-rest-card group cursor-pointer border border-border bg-bg p-6 transition-colors duration-200 hover:border-ink hover:bg-white"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-ink group-hover:text-cta">{item.title}</h3>
                  {"soon" in item && item.soon ? (
                    <span className="text-xs font-medium uppercase tracking-wide text-muted">Soon</span>
                  ) : (
                    <IconArrow className="h-4 w-4 text-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                  )}
                </div>
                <p className="mt-3 text-sm text-muted">{item.body}</p>
              </Link>
            ))}
          </div>
        </Section>
      </SectionEnter>

      <SectionEnter>
        <div className="section-enter">
          <ReviewsCarousel tone="light" />
        </div>
      </SectionEnter>

      <SectionEnter>
        <Section tone="surface" id="faq" className="section-enter">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-cta">FAQ</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Common questions before you reach out
              </h2>
              <p className="mt-4 text-muted">
                Still unsure? Open a question, then jump to contact when you are ready.
              </p>
              <Button href="/#contact" variant="secondary" className="mt-6">
                Talk to us
                <IconArrow />
              </Button>
            </div>
            <FaqAccordion />
          </div>
        </Section>
      </SectionEnter>

      <SectionEnter>
        <Section id="contact" tone="ink" className="section-enter !py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Tell us what you need next.
              </h2>
              <p className="mt-4 max-w-md text-slate-300">
                Choose a need, add a few details, and we will reply with a clear path for design, development
                or marketing work.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-slate-200">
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
                  <a href={SITE.mapsHref} target="_blank" rel="noreferrer" className="cursor-pointer hover:text-white">
                    {SITE.address}
                  </a>
                </li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </Section>
      </SectionEnter>
    </>
  );
}
