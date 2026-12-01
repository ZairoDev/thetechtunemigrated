import { reviews } from "@/lib/home-content";

type ReviewsCarouselProps = {
  tone?: "light" | "dark";
  /** When false, parent owns the section heading. */
  withHeading?: boolean;
};

const LOOPS = 4;

function ReviewCard({
  name,
  handle,
  image,
  quote,
  dark,
}: (typeof reviews)[number] & { dark: boolean }) {
  return (
    <article
      className={`flex max-w-[320px] flex-col rounded-lg border-t bg-gradient-to-b p-4 text-start transition-colors duration-300 sm:max-w-[320px] sm:p-6 ${
        dark
          ? "border-white/10 from-white/10 to-white/[0.03] hover:from-white/[0.14] hover:to-white/[0.06]"
          : "border-border from-slate-200/80 to-slate-100/40 hover:from-slate-200 hover:to-slate-100/60"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full text-sm font-semibold ${
            dark ? "bg-white/15 text-white" : "bg-slate-200 text-ink"
          }`}
        >
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={name}
              width={48}
              height={48}
              className="aspect-square h-full w-full object-cover"
            />
          ) : (
            <span aria-hidden>{name.slice(0, 1)}</span>
          )}
        </span>
        <div className="flex flex-col items-start">
          <h3
            className={`text-md font-semibold leading-none ${
              dark ? "text-white" : "text-ink"
            }`}
          >
            {name}
          </h3>
          <p className={`text-sm ${dark ? "text-white/55" : "text-muted"}`}>{handle}</p>
        </div>
      </div>
      <p className={`mt-4 text-sm sm:text-base ${dark ? "text-white/70" : "text-muted"}`}>
        {quote}
      </p>
    </article>
  );
}

function MarqueeTrack({ dark }: { dark: boolean }) {
  return (
    <div className="flex shrink-0 animate-marquee flex-row justify-around [gap:var(--gap)] group-hover:[animation-play-state:paused]">
      {reviews.map((review) => (
        <ReviewCard key={review.name} {...review} dark={dark} />
      ))}
    </div>
  );
}

export default function ReviewsCarousel({
  tone = "dark",
  withHeading = true,
}: ReviewsCarouselProps) {
  const dark = tone === "dark";

  return (
    <section
      aria-label="Reviews"
      className={`relative z-[1] w-full py-12 sm:py-24 md:py-32 ${
        dark ? "bg-[#050505] text-foreground" : "bg-bg text-ink"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 text-center sm:gap-16">
        {withHeading ? (
          <div className="flex flex-col items-center gap-4 px-4 sm:gap-8">
            <h2
              className={`max-w-[720px] text-3xl font-semibold leading-tight sm:text-5xl sm:leading-tight ${
                dark ? "text-white" : "text-ink"
              }`}
            >
              Trusted by clients worldwide
            </h2>
            <p
              className={`text-md max-w-[600px] font-medium sm:text-xl ${
                dark ? "text-white/65" : "text-muted"
              }`}
            >
              Join businesses already growing with The Tech Tune — design, build, and marketing in
              one place.
            </p>
          </div>
        ) : null}

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <div className="group flex w-full flex-row overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]">
            {Array.from({ length: LOOPS }, (_, i) => (
              <MarqueeTrack key={i} dark={dark} />
            ))}
          </div>
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 sm:block ${
              dark ? "bg-gradient-to-r from-[#050505]" : "bg-gradient-to-r from-bg"
            }`}
          />
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 sm:block ${
              dark ? "bg-gradient-to-l from-[#050505]" : "bg-gradient-to-l from-bg"
            }`}
          />
        </div>
      </div>
    </section>
  );
}
