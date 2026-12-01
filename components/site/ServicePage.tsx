import Link from "next/link";
import Button from "./Button";
import Section from "./Section";
import { IconArrow } from "./icons";
import { SITE } from "@/lib/site";

export type ServicePageData = {
  title: string;
  eyebrow: string;
  summary: string;
  intro: string;
  sections: { heading: string; body: string }[];
  benefits?: string[];
  related?: { href: string; label: string }[];
};

export default function ServicePage({ data }: { data: ServicePageData }) {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-20 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{data.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {data.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{data.summary}</p>
          <div className="mt-8">
            <Button href="/#contact" variant="primary">
              Get in touch
              <IconArrow />
            </Button>
          </div>
        </div>
      </section>

      <Section>
        <div className="max-w-3xl">
          <p className="text-base leading-relaxed text-muted sm:text-lg">{data.intro}</p>
        </div>

        <div className="mt-14 space-y-12">
          {data.sections.map((section) => (
            <article key={section.heading} className="max-w-3xl border-t border-border pt-10">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">{section.heading}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{section.body}</p>
            </article>
          ))}
        </div>

        {data.benefits && data.benefits.length > 0 ? (
          <div className="mt-14 max-w-3xl border-t border-border pt-10">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">Why teams choose us</h2>
            <ul className="mt-6 space-y-3">
              {data.benefits.map((item) => (
                <li key={item} className="flex gap-3 text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-cta" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {data.related && data.related.length > 0 ? (
          <div className="mt-14 border-t border-border pt-10">
            <h2 className="text-lg font-semibold text-ink">Related services</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {data.related.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="cursor-pointer border border-border px-4 py-2 text-sm text-ink-soft transition-colors duration-200 hover:border-ink-soft hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </Section>

      <Section tone="surface">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Ready to start?</h2>
            <p className="mt-2 text-muted">
              Reach us at{" "}
              <a href={SITE.phoneHref} className="cursor-pointer text-cta hover:text-cta-hover">
                {SITE.phone}
              </a>{" "}
              or{" "}
              <a href={SITE.emailHref} className="cursor-pointer text-cta hover:text-cta-hover">
                {SITE.email}
              </a>
              .
            </p>
          </div>
          <Button href="/#contact" variant="primary">
            Contact {SITE.shortName}
          </Button>
        </div>
      </Section>
    </>
  );
}
