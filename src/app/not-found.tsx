import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

import { LogoMark } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-28 text-center">
      <LogoMark idPrefix="notfound" className="h-12 w-auto" />

      <p className="mt-8 text-sm font-bold tracking-[0.14em] text-primary-600 uppercase">
        404
      </p>

      <h1 className="text-h2 mt-3 text-ink">This page doesn&rsquo;t exist.</h1>

      <p className="text-lead mt-5 max-w-md text-muted">
        The link may be out of date, or the page may have moved. Everything
        lives on the home page.
      </p>

      <div className="mt-9">
        <Link
          href="/"
          className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gradient-action px-7 text-[0.9375rem] font-semibold text-white shadow-brand transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-0.5"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </div>
  );
}
