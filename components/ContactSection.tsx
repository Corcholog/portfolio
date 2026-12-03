import { Download, Mail } from "lucide-react";
import type { Content } from "@/content";
import { cvPath, identity } from "@/content/shared";
import type { Locale } from "@/lib/i18n";
import { CopyEmailButton } from "./CopyEmailButton";
import { ExternalLink } from "./ExternalLink";

type Props = {
  locale: Locale;
  content: Content;
};

const outlineButton =
  "border-line-strong/80 bg-card/60 hover:bg-chip hover:border-ink active:bg-chip inline-flex min-h-11 items-center gap-1.5 rounded-xl border px-5 text-sm font-medium motion-safe:transition motion-safe:active:scale-[0.98] sm:text-base";

export function ContactSection({ locale, content }: Props) {
  const { contact, hero, ui } = content;

  return (
    <div className="reveal mt-8">
      <p className="font-display max-w-2xl text-2xl leading-snug tracking-tight sm:text-4xl">
        {contact.line}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          id="contact-email"
          href={`mailto:${identity.email}`}
          className="text-accent inline-flex min-h-11 items-center gap-2.5 font-mono text-base break-all underline decoration-current/40 underline-offset-4 hover:decoration-current motion-safe:transition sm:text-xl"
        >
          <Mail aria-hidden className="size-5 shrink-0" />
          {identity.email}
        </a>
        <CopyEmailButton
          targetId="contact-email"
          label={ui.copyEmail}
          copiedLabel={ui.copied}
          failedLabel={ui.copyFailed}
        />
      </div>
      <ul className="border-line mt-8 flex flex-wrap gap-2.5 border-t pt-6">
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
            href={identity.linkedin}
            newTabLabel={ui.newTab}
            className={outlineButton}
          >
            {hero.linkedin}
          </ExternalLink>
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
      </ul>
    </div>
  );
}
