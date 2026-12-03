import type { Content, ProjectContent } from "@/content";
import type { ProjectId } from "@/content/shared";
import { projectFacts } from "@/content/shared";
import { visible } from "@/lib/placeholders";
import { ExternalLink } from "./ExternalLink";
import { ImageLightbox } from "./ImageLightbox";
import { SpotlightCard } from "./SpotlightCard";

type Props = {
  id: ProjectId;
  index: string;
  featured?: boolean;
  project: ProjectContent;
  ui: Content["ui"];
  /** Extra content below the card body, e.g. a collapsible evaluation. */
  children?: React.ReactNode;
};

const linkClass =
  "border-line-strong/80 hover:bg-chip hover:border-ink active:bg-chip inline-flex min-h-10 items-center gap-1 rounded-xl border px-4 text-sm font-medium motion-safe:transition motion-safe:active:scale-[0.98]";

export function ProjectCard({
  id,
  index,
  featured = false,
  project,
  ui,
  children,
}: Props) {
  const facts = projectFacts[id];
  const demo = visible(facts.demo);
  const repo = visible(facts.repo);
  const pdf = visible(facts.pdf);
  const imageFacts = facts.image;
  const image = imageFacts ? visible(imageFacts.src) : null;
  const imageAlt = project.imageAlt;
  const hasImage = Boolean(imageFacts && image && imageAlt);
  const result = visible(project.result);

  const resultBlock = result ? (
    <p className="border-accent bg-band/70 mt-5 rounded-r-xl border-l-2 px-4 py-3 text-sm leading-relaxed">
      <span className="text-accent font-mono text-xs font-medium tracking-wide uppercase">
        {project.resultLabel}
      </span>
      <span aria-hidden className="text-muted">
        {" "}
        ·{" "}
      </span>
      <span className="sr-only">: </span>
      {result}
    </p>
  ) : null;

  const stackList = (
    <ul className="mt-5 flex flex-wrap gap-1.5">
      {facts.stack.map((tech) => (
        <li
          key={tech}
          className="border-line text-muted rounded-md border px-2 py-0.5 font-mono text-[11px]"
        >
          {tech}
        </li>
      ))}
    </ul>
  );

  const actionLinks = (demo || repo || pdf) && (
    <ul className="mt-6 flex flex-wrap gap-2.5">
      {demo && (
        <li>
          <ExternalLink
            href={demo}
            newTabLabel={ui.newTab}
            context={project.title}
            className={linkClass}
          >
            {ui.demo}
          </ExternalLink>
        </li>
      )}
      {repo && (
        <li>
          <ExternalLink
            href={repo}
            newTabLabel={ui.newTab}
            context={project.title}
            className={linkClass}
          >
            {ui.repo}
          </ExternalLink>
        </li>
      )}
      {pdf && (
        <li>
          <ExternalLink
            href={pdf}
            newTabLabel={ui.newTab}
            context={project.title}
            className={linkClass}
          >
            {ui.slides}
          </ExternalLink>
        </li>
      )}
    </ul>
  );

  if (featured) {
    return (
      <SpotlightCard
        as="article"
        id={id}
        className="group border-line bg-card reveal hover:border-line-strong/80 shadow-cozy hover:shadow-lift scroll-mt-28 overflow-hidden rounded-2xl border motion-safe:transition motion-safe:duration-300"
      >
        <div className="border-line bg-band/50 flex flex-wrap items-center justify-between gap-2 border-b px-6 py-3 sm:px-9">
          <span className="text-accent font-mono text-xs font-medium tracking-[0.18em]">
            {index}
          </span>
          <p className="text-muted font-mono text-xs">{project.dates}</p>
        </div>
        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start lg:gap-10">
          <div className="min-w-0">
            <h3 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-muted mt-1 text-sm italic">
                {project.subtitle}
              </p>
            )}
            <p className="mt-4 text-base leading-relaxed">{project.problem}</p>
            <ul className="text-muted marker:text-accent mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            {resultBlock}
            {stackList}
            {actionLinks}
          </div>
          {hasImage && imageFacts && image && imageAlt && (
            <div className="border-line bg-band/40 shadow-cozy self-start rounded-xl border p-1.5">
              <ImageLightbox
                src={image}
                alt={imageAlt}
                width={imageFacts.width}
                height={imageFacts.height}
                sizes="(min-width: 1024px) 46vw, 100vw"
                label={ui.expandImage}
                closeLabel={ui.close}
                context={project.title}
              />
            </div>
          )}
        </div>
        {children}
      </SpotlightCard>
    );
  }

  return (
    <SpotlightCard
      as="article"
      id={id}
      className="group border-line bg-card reveal hover:border-line-strong/80 shadow-cozy hover:shadow-lift flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border motion-safe:transition motion-safe:duration-300"
    >
      <div className="border-line bg-band/50 flex flex-wrap items-center justify-between gap-2 border-b px-6 py-3">
        <span className="text-accent font-mono text-xs font-medium tracking-[0.18em]">
          {index}
        </span>
        <p className="text-muted font-mono text-xs">{project.dates}</p>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {hasImage && imageFacts && image && imageAlt && (
          <div className="border-line bg-band/40 mb-6 rounded-xl border p-1.5">
            <ImageLightbox
              src={image}
              alt={imageAlt}
              width={imageFacts.width}
              height={imageFacts.height}
              sizes="(min-width: 1024px) 42vw, 100vw"
              label={ui.expandImage}
              closeLabel={ui.close}
              context={project.title}
            />
          </div>
        )}
        <h3 className="font-display text-2xl font-medium tracking-tight sm:text-[1.7rem]">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="text-muted mt-1 text-sm italic">{project.subtitle}</p>
        )}
        <p className="mt-3 text-sm leading-relaxed sm:text-base">
          {project.problem}
        </p>
        <ul className="text-muted marker:text-accent mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        {resultBlock}
        <div className="mt-auto pt-2">
          {stackList}
          {actionLinks}
        </div>
      </div>
      {children}
    </SpotlightCard>
  );
}
