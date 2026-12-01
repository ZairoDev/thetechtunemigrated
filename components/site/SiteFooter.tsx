import Image from "next/image";
import Link from "next/link";
import { SERVICE_LINKS, SITE } from "@/lib/site";
import { IconMail, IconMap, IconPhone } from "./icons";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <div>
          <Link href="/" className="inline-block">
            <Image src="/logo.png" alt={SITE.name} width={160} height={44} className="h-10 w-auto brightness-0 invert" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
            We expand business ideas into concrete digital plans — web design, mobile apps, digital
            marketing, and content that help you grow from the ground up.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            <li>
              <a href={SITE.phoneHref} className="inline-flex cursor-pointer items-center gap-2 hover:text-white">
                <IconPhone />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.emailHref} className="inline-flex cursor-pointer items-center gap-2 hover:text-white">
                <IconMail />
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex cursor-pointer items-start gap-2 hover:text-white"
              >
                <IconMap className="mt-0.5 shrink-0" />
                <span>{SITE.address}</span>
              </a>
            </li>
            <li className="pt-2">
              <Link href="/privacy" className="cursor-pointer hover:text-white">
                Privacy Policy
              </Link>
              <span className="mx-2 text-slate-500">·</span>
              <Link href="/tnc" className="cursor-pointer hover:text-white">
                Terms
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Send a message</h2>
          <form action="#" method="post" className="mt-5 space-y-3">
            <label className="block">
              <span className="sr-only">Name</span>
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="w-full border border-white/20 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="sr-only">Email</span>
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full border border-white/20 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="w-full cursor-pointer border border-cta bg-cta px-4 py-2.5 text-sm font-medium text-white hover:bg-cta-hover"
            >
              Send
            </button>
          </form>
          <p className="mt-6 text-xs text-slate-500">
            Popular:{" "}
            {SERVICE_LINKS.slice(0, 4).map((s, i) => (
              <span key={s.href}>
                <Link href={s.href} className="cursor-pointer hover:text-slate-300">
                  {s.label}
                </Link>
                {i < 3 ? ", " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Kanpur, Uttar Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
