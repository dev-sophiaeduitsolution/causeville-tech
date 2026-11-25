import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-[0.1em] uppercase",
        tone === "light"
          ? "border-primary-100 bg-primary-50 text-primary-700"
          : "border-white/15 bg-white/10 text-white/80",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-gradient-brand"
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
  headingId,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
  headingId?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}

      <h2
        id={headingId}
        className={cn(
          "text-h2 max-w-3xl",
          tone === "light" ? "text-ink" : "text-white",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "text-lead max-w-2xl",
            tone === "light" ? "text-muted" : "text-white/70",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
