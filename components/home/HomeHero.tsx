import SiteHeader from "@/components/site/SiteHeader";
import { CinematicHero } from "@/components/ui/cinematic-landing-hero";

export default function HomeHero() {
  return (
    <div className="tt-hero overflow-x-hidden w-full">
      <SiteHeader />
      <CinematicHero
        brandName="Tech Tune"
        tagline1="Give your big idea"
        tagline2="the digital edge it deserves"
        heroSubline="Web design, mobile apps, SEO and marketing from The Tech Tune — from first layout to live campaigns."
        cardHeading="Build. Launch. Grow."
        cardDescription={
          <>
            <span className="font-semibold text-white">The Tech Tune</span> delivers web design, mobile
            apps, SEO, and content — from first layout to live campaigns that help your business grow.
          </>
        }
        metricValue={120}
        metricLabel="Projects Live"
        ctaHeading="Let’s build yours."
        ctaDescription="Tell us what you need — design, development, or marketing — and we will reply with a clear path."
        primaryCtaHref="/#contact"
        primaryCtaLabel="Get in touch"
        secondaryCtaHref="/#about"
        secondaryCtaLabel="About us"
      />
    </div>
  );
}
