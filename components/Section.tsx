type Props = {
  id: string;
  index?: string;
  title: string;
  /** Full-width tinted band behind the section. */
  band?: boolean;
  children?: React.ReactNode;
};

/** Anchored page section with an editorial index rule and heading. */
export function Section({ id, index, title, band = false, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`py-10 sm:py-16 ${band ? "band" : ""}`}
    >
      <div className="reveal">
        <div className="flex items-center gap-3">
          {index && (
            <span
              aria-hidden
              className="text-accent font-mono text-xs font-medium tracking-[0.2em]"
            >
              {index}
            </span>
          )}
          <span aria-hidden className="bg-line-strong/40 h-px flex-1" />
        </div>
        <h2
          id={`${id}-title`}
          className="font-display mt-3 text-3xl font-medium tracking-tight sm:text-4xl lg:text-[2.6rem]"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
