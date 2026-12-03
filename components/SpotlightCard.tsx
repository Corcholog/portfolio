"use client";

import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type Props<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

/** Tracks mouse position as CSS variables (`--spot-x`, `--spot-y`) for card hover glow. */
export function SpotlightCard<T extends ElementType = "div">({
  as,
  children,
  className = "",
  ...rest
}: Props<T>) {
  const Component = as ?? "div";

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spot-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spot-y",
      `${event.clientY - rect.top}px`,
    );
  }

  return (
    <Component
      onPointerMove={handlePointerMove}
      className={`spotlight-card ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
