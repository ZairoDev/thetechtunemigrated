import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "ghostLight";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type LinkProps = CommonProps & {
  href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const variants: Record<Variant, string> = {
  primary: "bg-cta text-white hover:bg-cta-hover border border-cta",
  secondary: "bg-transparent text-ink border border-ink hover:bg-ink hover:text-white",
  ghost: "bg-transparent text-ink border border-border hover:border-ink-soft hover:text-ink",
  ghostLight: "bg-transparent text-white border border-white/40 hover:border-white hover:bg-white/10",
};

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta";

export default function Button(props: LinkProps | NativeButtonProps) {
  const variant = props.variant ?? "primary";
  const className = props.className ?? "";
  const classes = `${base} ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    const { href, children, ...rest } = props;
    delete (rest as { variant?: Variant }).variant;
    delete (rest as { className?: string }).className;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { children, ...rest } = props as NativeButtonProps;
  delete (rest as { variant?: Variant }).variant;
  delete (rest as { className?: string }).className;
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
