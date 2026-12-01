"use client";

import { MonitorSmartphone, Target, TrendingUp } from "lucide-react";
import { WaveMesh } from "@/components/ui/wave-mesh";
import SectionEnter from "./SectionEnter";

const steps = [
  {
    number: "01",
    title: "Define",
    description: "Understand your goals, audience and priorities.",
    Icon: Target,
  },
  {
    number: "02",
    title: "Build",
    description: "Turn ideas into digital products that work.",
    Icon: MonitorSmartphone,
  },
  {
    number: "03",
    title: "Grow",
    description: "Launch, measure and continuously improve.",
    Icon: TrendingUp,
  },
] as const;

/** Quadratic curves in a 100×48 viewBox — node sits at the apex. */
const BRIDGES = [
  {
    className: "process-bridge--up",
    path: "M 1 30 Q 50 2 99 30",
  },
  {
    className: "process-bridge--down",
    path: "M 1 18 Q 50 46 99 18",
  },
] as const;

export default function AboutSection() {
  return (
    <SectionEnter stagger=".process-card">
      <section
        id="about"
        aria-label="About The Tech Tune"
        className="section-enter tt-about process-section relative overflow-hidden"
      >
        <WaveMesh
          className="w-full text-white"
          colors={["#08080b", "#c8c8d0", "#B85AA8"]}
          crests
        >
          <div className="process-glow" aria-hidden="true" />

          <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="process-main-heading">
                Digital work that
                <br />
                moves business <span>forward.</span>
              </h2>

              <p className="process-intro">
                We turn business ideas into digital experiences that deliver measurable growth.
              </p>
            </div>

            <div className="mb-12 mt-12 text-center md:mb-14 md:mt-14">
              <h3 className="process-subheading">
                From brief <span>to launch.</span>
              </h3>
              <div className="heading-underline" aria-hidden="true" />
              <p className="process-caption">One team. Three steps. Measurable progress.</p>
            </div>

            <div className="process-grid">
              {steps.map(({ number, title, description, Icon }, index) => {
                const bridge = BRIDGES[index];

                return (
                  <article key={number} className="process-card group">
                    <div className="process-card-surface" aria-hidden="true" />

                    <div className="process-icon">
                      <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                    </div>

                    {bridge ? (
                      <div
                        className={`process-bridge ${bridge.className}`}
                        aria-hidden="true"
                      >
                        <svg
                          className="process-bridge-svg"
                          viewBox="0 0 100 48"
                          preserveAspectRatio="none"
                        >
                          <defs>
                            <linearGradient
                              id={`process-bridge-grad-${index}`}
                              x1="0%"
                              y1="0%"
                              x2="100%"
                              y2="0%"
                            >
                              <stop offset="0%" stopColor="#b85aa8" stopOpacity="0.35" />
                              <stop offset="50%" stopColor="#e2c8dc" stopOpacity="1" />
                              <stop offset="100%" stopColor="#b85aa8" stopOpacity="0.35" />
                            </linearGradient>
                          </defs>
                          <path className="process-bridge-path-glow" d={bridge.path} />
                          <path
                            className="process-bridge-path"
                            d={bridge.path}
                            stroke={`url(#process-bridge-grad-${index})`}
                          />
                          <path className="process-bridge-path-flow" d={bridge.path} />
                        </svg>
                      </div>
                    ) : null}

                    <div className="process-card-content">
                      <h4>
                        <span>{number}.</span> {title}
                      </h4>
                      <p>{description}</p>
                    </div>

                    <div className="card-bottom-glow" aria-hidden="true" />
                  </article>
                );
              })}
            </div>
          </div>
        </WaveMesh>
      </section>
    </SectionEnter>
  );
}
