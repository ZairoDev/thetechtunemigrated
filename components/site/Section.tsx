import type { ReactNode } from "react";
import Container from "./Container";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  tone?: "default" | "surface" | "ink";
};

const toneClass = {
  default: "bg-bg",
  surface: "bg-surface",
  ink: "bg-ink text-white",
} as const;

export default function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  tone = "default",
}: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-24 ${toneClass[tone]} ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
