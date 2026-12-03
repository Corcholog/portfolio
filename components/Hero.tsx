import { Download, Mail } from "lucide-react";
import Image from "next/image";
import type { Content } from "@/content";
import { cvPath, identity } from "@/content/shared";
import type { Locale } from "@/lib/i18n";
import { ExternalLink } from "./ExternalLink";

type Props = {
  locale: Locale;
  content: Content;
};

const outlineButton =
  "border-line-strong/80 bg-card/75 hover:bg-card hover:border-ink active:bg-card inline-flex min-h-11 items-center gap-1.5 rounded-xl border px-5 text-sm font-medium backdrop-blur-xs motion-safe:transition motion-safe:active:scale-[0.98] motion-safe:hover:-translate-y-0.5 sm:text-base";

export function Hero({ locale, content }: Props) {
  const { meta, hero, ui } = content;

  return (
    <section id="top" className="relative isolate pt-12 pb-6 sm:pt-18 sm:pb-10">
      {/* Decorative cork wash behind the hero. */}
      <div aria-hidden className="hero-wash">
        <Image
          src="/textures/corks-wash.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={78}
        />
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
        <div className="max-w-3xl">
          <p
            className="hero-rise text-accent flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] uppercase sm:text-sm"
            style={{ animationDelay: "0ms" }}
          >
            <span
              aria-hidden
              className="bg-accent size-2 shrink-0 rotate-45 rounded-[1px]"
            />
            {meta.roleLine}
          </p>
          <h1
            className="hero-rise font-display mt-5 max-w-2xl text-4xl leading-[1.05] font-medium tracking-[-0.02em] sm:text-5xl lg:text-[3.7rem]"
            style={{ animationDelay: "60ms" }}
          >
            <span className="sr-only">{meta.name}. </span>
            {meta.tagline}
          </h1>
          <p
            className="hero-rise border-sage text-muted mt-7 flex max-w-xl items-start gap-3 border-l-2 pl-4 text-sm leading-relaxed sm:items-center sm:text-base"
            style={{ animationDelay: "120ms" }}
          >
            <span
              aria-hidden
              className="bg-sage mt-1.5 size-2 shrink-0 rounded-full shadow-[0_0_0_4px_color-mix(in_srgb,var(--sage)_25%,transparent)] sm:mt-0"
            />
            {hero.location}
          </p>
          <ul
            className="hero-rise mt-8 flex flex-wrap items-center gap-2.5"
            style={{ animationDelay: "180ms" }}
          >
            <li>
              <a
                href={cvPath[locale]}
                download
                className="bg-accent text-on-accent shadow-cozy hover:shadow-lift active:bg-accent/90 inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-medium motion-safe:transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] sm:text-base"
              >
                <Download aria-hidden className="size-4" />
                {ui.cv}
              </a>
            </li>
            <li>
              <ExternalLink
                href={identity.github}
                newTabLabel={ui.newTab}
                className={outlineButton}
              >
                {hero.github}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink
                href={identity.linkedin}
                newTabLabel={ui.newTab}
                className={outlineButton}
              >
                {hero.linkedin}
              </ExternalLink>
            </li>
            <li>
              <a href={`mailto:${identity.email}`} className={outlineButton}>
                <Mail aria-hidden className="size-4" />
                {hero.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Decorative circular seal. */}
        <div
          aria-hidden
          className="hero-rise relative hidden size-48 shrink-0 items-center justify-center lg:flex"
          style={{ animationDelay: "160ms" }}
        >
          <div className="border-accent/35 bg-bg/55 shadow-cozy relative grid size-44 place-items-center rounded-full border backdrop-blur-xs">
            <svg
              viewBox="0 0 200 200"
              className="animate-seal-spin text-accent/85 size-40"
            >
              <defs>
                <path
                  id="corcho-seal-ring"
                  d="M 100,100 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
                />
              </defs>
              <circle
                cx="100"
                cy="100"
                r="88"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeDasharray="2 5"
              />
              <circle
                cx="100"
                cy="100"
                r="56"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.3"
              />
              <text
                fill="currentColor"
                fontSize="11.2"
                fontFamily="var(--font-mono)"
                letterSpacing="3.4"
              >
                <textPath href="#corcho-seal-ring" startOffset="0%">
                  CORCHOLOG · NECOCHEA · EST. 2026 ·
                </textPath>
              </text>
            </svg>
            <span className="bg-accent/15 border-accent/50 absolute grid size-14 place-items-center rounded-full border">
              <svg
                viewBox="0 0 24 24"
                className="text-accent size-6"
                fill="currentColor"
              >
                <path d="M12 3 21 12 12 21 3 12Z" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
