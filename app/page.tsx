import type { Metadata } from "next";
import AboutSection from "@/components/home/AboutSection";
import BrkRestGradient from "@/components/home/BrkRestGradient";
import BrkRestWithWave from "@/components/home/BrkRestWithWave";
import HomeHero from "@/components/home/HomeHero";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import SectionEnter from "@/components/home/SectionEnter";
import ServiceExplorer from "@/components/home/ServiceExplorer";
import StaticHtml from "@/components/StaticHtml";
import { splitHomeHtml } from "@/lib/loadHtml";

export const metadata: Metadata = {
  title: "The Tech Tune",
};

export default function HomePage() {
  const { before, afterBeforeReviews, afterAfterReviews } = splitHomeHtml();

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
.brk-header,
.brk-header-mobile {
  display: none !important;
}
.tt-hero .pin-spacer,
.pin-spacer {
  background: #050505 !important;
}
.tt-about + *,
#about + * {
  margin-top: 0 !important;
}

/* Solutions — mauve accents; black/white shade gradient (no wave / photo) */
.tt-brk-rest {
  --brand-primary: #B85AA8;
  --brand-primary-rgb: 184, 90, 168;
}
.tt-brk-rest .overlay__white.bg__style {
  background-image: none !important;
  background-color: transparent !important;
}
.tt-brk-rest .overlay__white:after {
  background: transparent !important;
  opacity: 0 !important;
}
.info-box__wrapper-strict {
  height: auto !important;
  padding: 60px 35px 140px !important;
}
.tt-brk-rest .info-box__wrapper-strict > * {
  color: #f5f5f5 !important;
}
.tt-brk-rest .info-box__wrapper-strict p {
  color: rgba(255, 255, 255, 0.65) !important;
}
.tt-brk-rest .info-box__wrapper-strict svg * {
  stroke: #B85AA8 !important;
}
.tt-brk-rest .info-box__wrapper-strict .btn-sliding-left i {
  color: #B85AA8 !important;
}
.tt-brk-rest .info-box__wrapper-strict .btn-sliding-left .border {
  border-color: rgba(184, 90, 168, 0.35) !important;
}
.tt-brk-rest .info-box__wrapper-strict:hover,
.tt-brk-rest .info-box__wrapper-strict.current {
  background: #B85AA8 !important;
  box-shadow: 0 5px 16px 0 rgba(184, 90, 168, 0.5) !important;
}
.tt-brk-rest .info-box__wrapper-strict:hover svg *,
.tt-brk-rest .info-box__wrapper-strict.current svg * {
  stroke: #fff !important;
}
.tt-brk-rest .info-box__wrapper-strict:hover .btn-sliding-left i,
.tt-brk-rest .info-box__wrapper-strict.current .btn-sliding-left i {
  color: #fff !important;
}
.tt-brk-rest .info-box__wrapper-strict:hover .btn-sliding-left .border,
.tt-brk-rest .info-box__wrapper-strict.current .btn-sliding-left .border {
  background: #B85AA8 !important;
  border-color: #B85AA8 !important;
}
.brk-button-shadow {
  -webkit-box-shadow: 0 5px 16px rgba(184, 90, 168, 0.5) !important;
  -moz-box-shadow: 0 5px 16px rgba(184, 90, 168, 0.5) !important;
  box-shadow: 0 5px 16px rgba(184, 90, 168, 0.5) !important;
  margin: 20px !important;
}
`,
        }}
      />
      <StaticHtml html={before} />
      <HomeHero />
      <AboutSection />
      <ServiceExplorer />
      <SectionEnter>
        <div className="section-enter">
          <BrkRestGradient>
            <StaticHtml html={afterBeforeReviews} />
          </BrkRestGradient>
        </div>
      </SectionEnter>
      <SectionEnter>
        <div className="section-enter">
          <ReviewsCarousel tone="dark" />
        </div>
      </SectionEnter>
      <SectionEnter>
        <div className="section-enter">
          <BrkRestWithWave>
            <StaticHtml html={afterAfterReviews} />
          </BrkRestWithWave>
        </div>
      </SectionEnter>
    </>
  );
}
