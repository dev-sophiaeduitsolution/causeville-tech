import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import type { ReactNode } from "react";

export function LegalShell({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <article className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[linear-gradient(180deg,#FAFBFF,transparent)]"
      />

      <div className="container-page py-28 sm:py-32">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-primary-700"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>

          <h1 className="text-h2 mt-7 text-ink">{title}</h1>

          <p className="mt-3 text-sm text-muted-soft">
            Last updated: <time dateTime={updated}>{updated}</time>
          </p>

          <p className="text-lead mt-6 text-muted">{intro}</p>

          <div className="mt-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <Info
              className="mt-0.5 size-4.5 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-amber-900">
              <strong className="font-semibold">
                Before this site goes live:
              </strong>{" "}
              sections marked{" "}
              <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[0.8em]">
                [TO CONFIRM]
              </code>{" "}
              need the organization&rsquo;s real details, and this document
              should be reviewed by a qualified legal adviser for the
              jurisdictions it operates in. It is a working draft, not legal
              advice.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-8">{children}</div>
        </div>
      </div>
    </article>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">
        {heading}
      </h2>
      <div className="mt-3 flex flex-col gap-3 text-[0.9375rem] leading-relaxed text-muted [&_a]:font-medium [&_a]:text-primary-600 [&_a]:underline [&_a]:underline-offset-2 [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
        {children}
      </div>
    </section>
  );
}

/** Inline marker for a value that must be supplied before launch. */
export function ToConfirm({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-amber-100 px-1.5 py-0.5 font-medium text-amber-900">
      [TO CONFIRM: {children}]
    </mark>
  );
}
