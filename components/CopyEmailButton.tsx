"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Props = {
  targetId: string;
  label: string;
  copiedLabel: string;
  failedLabel: string;
};

let lastAnnouncement = "";

/** Copies `targetId` text via Invoker Commands, with a click fallback and status region. */
export function CopyEmailButton({
  targetId,
  label,
  copiedLabel,
  failedLabel,
}: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const report = (ok: boolean) => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      let nextMessage = ok ? copiedLabel : failedLabel;
      if (nextMessage === lastAnnouncement) nextMessage += "\u00A0";
      lastAnnouncement = nextMessage;
      setStatus(ok ? "copied" : "failed");
      setMessage(nextMessage);
      timerRef.current = window.setTimeout(() => {
        setStatus("idle");
        setMessage("");
        timerRef.current = null;
      }, 2000);
    };

    const runCopy = async (target: Element | null) => {
      const text = target?.textContent?.trim() ?? "";
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        report(true);
      } catch {
        report(false);
      }
    };

    if ("CommandEvent" in window) {
      const onCommand = (event: Event) => {
        const cmdEvent = event as Event & {
          command?: string;
          source?: Element | null;
        };
        if (cmdEvent.command === "--copy" && cmdEvent.source === button) {
          void runCopy(event.target as Element | null);
        }
      };
      document.addEventListener("command", onCommand, true);
      return () => {
        document.removeEventListener("command", onCommand, true);
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      };
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      void runCopy(document.getElementById(targetId));
    };
    button.addEventListener("click", onClick);
    return () => {
      button.removeEventListener("click", onClick);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [targetId, copiedLabel, failedLabel]);

  const invokerAttrs = {
    command: "--copy",
    commandfor: targetId,
  } as Record<string, string>;

  return (
    <span className="relative inline-flex items-center gap-2">
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        data-copied={status === "copied" ? "" : undefined}
        data-failed={status === "failed" ? "" : undefined}
        {...invokerAttrs}
        className="border-line-strong/80 bg-card/70 text-muted hover:bg-chip hover:text-ink hover:border-ink inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border px-3 motion-safe:transition motion-safe:active:scale-[0.98]"
      >
        {status === "copied" ? (
          <Check aria-hidden className="text-sage size-4" />
        ) : (
          <Copy aria-hidden className="size-4" />
        )}
      </button>
      <span
        role="status"
        className={`bg-chip text-chip-text pointer-events-none rounded-md px-2.5 py-1 font-mono text-xs motion-safe:transition-opacity ${
          message ? "opacity-100" : "opacity-0"
        }`}
      >
        {message}
      </span>
    </span>
  );
}
