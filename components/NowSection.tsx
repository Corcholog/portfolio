import type { Content } from "@/content";
import { flux } from "@/content/shared";
import { ImageLightbox } from "./ImageLightbox";
import { SpotlightCard } from "./SpotlightCard";

type Props = {
  content: Content;
};

export function NowSection({ content }: Props) {
  const { now, ui } = content;

  return (
    <SpotlightCard className="reveal border-line bg-card shadow-cozy mt-8 overflow-hidden rounded-2xl border">
      <div className="border-line bg-band/50 flex items-center gap-2.5 border-b px-6 py-3 sm:px-9">
        <span
          aria-hidden
          className="bg-sage size-2 shrink-0 rounded-full shadow-[0_0_0_4px_color-mix(in_srgb,var(--sage)_25%,transparent)]"
        />
        <p className="text-muted font-mono text-[11px] font-medium tracking-[0.16em] uppercase">
          {now.flux.eyebrow}
        </p>
      </div>
      <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start lg:gap-12">
        <div>
          <h3 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
            {now.flux.title}
          </h3>
          <p className="mt-4 max-w-prose leading-relaxed">{now.flux.intro}</p>
          <ul className="text-muted marker:text-accent mt-4 max-w-prose list-disc space-y-2.5 pl-5 text-sm leading-relaxed">
            {now.flux.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <p className="border-line text-muted mt-6 max-w-prose border-t pt-4 text-xs leading-relaxed">
            {now.flux.status}
          </p>
        </div>
        <figure className="self-start">
          <div className="border-line bg-band/40 shadow-cozy rounded-xl border p-1.5">
            <ImageLightbox
              src={flux.image.src}
              alt={now.flux.imageAlt}
              width={flux.image.width}
              height={flux.image.height}
              sizes="(min-width: 1024px) 46vw, 100vw"
              label={ui.expandImage}
              closeLabel={ui.close}
              context={flux.name}
            />
          </div>
          <figcaption className="text-muted mt-2.5 text-center font-mono text-xs">
            {now.flux.imageCaption}
          </figcaption>
        </figure>
      </div>
    </SpotlightCard>
  );
}
