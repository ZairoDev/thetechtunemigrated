import Section from "./Section";

export type LegalPageData = {
  title: string;
  updated?: string;
  sections: { heading?: string; body: string }[];
};

export default function LegalPage({ data }: { data: LegalPageData }) {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-20 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{data.title}</h1>
          {data.updated ? <p className="mt-3 text-sm text-slate-400">{data.updated}</p> : null}
        </div>
      </section>
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          {data.sections.map((section, index) => (
            <article key={section.heading ?? index}>
              {section.heading ? (
                <h2 className="text-xl font-semibold text-ink">{section.heading}</h2>
              ) : null}
              <p className={`text-base leading-relaxed text-muted ${section.heading ? "mt-3" : ""}`}>
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
