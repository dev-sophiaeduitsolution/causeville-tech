import { ArrowRight, Sparkles } from "lucide-react";

import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "@/components/ui/HeroVisual";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 md:pt-36 lg:pb-24"
    >
      {/* Background wash — sampled from the logo's own backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#FAFBFF_0%,#FFFFFF_55%,#FFFFFF_100%)]" />
        <div className="bg-dot-grid absolute inset-x-0 top-0 h-[38rem] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)] opacity-60" />
        <div className="absolute -top-40 -right-32 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(43,75,254,0.12),transparent_62%)] blur-2xl" />
        <div className="absolute -bottom-48 -left-40 size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(43,182,86,0.12),transparent_62%)] blur-2xl" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-10 xl:gap-14">
          {/* Copy */}
          <div className="flex flex-col items-start">
            <Reveal>
              <span className="ring-gradient inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink-soft">
                <Sparkles
                  className="size-3.5 text-primary-500"
                  aria-hidden="true"
                />
                Nonprofit technology, built with purpose
              </span>
            </Reveal>

            <Reveal delay={60}>
              <h1
                id="hero-heading"
                className="text-display mt-6 text-ink"
              >
                Empowering Nonprofit Organizations Through{" "}
                <span className="text-gradient-brand">Smarter Technology.</span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="text-lead mt-6 max-w-xl text-muted">
                From digital innovation to intelligent solutions, we help
                nonprofits, charities, and purpose-driven organizations build
                stronger digital foundations and create greater impact.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-6 flex items-center gap-3 text-sm font-semibold tracking-[0.02em] text-ink-soft">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-gradient-brand"
                />
                {siteConfig.tagline}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href="#services" size="lg">
                  Explore Our Services
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink href="#contact" variant="secondary" size="lg">
                  Let&rsquo;s Build Something Together
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <p className="mt-9 text-sm text-muted-soft">
                A brand by{" "}
                <span className="font-semibold text-muted">
                  {siteConfig.parentCompany}
                </span>{" "}
                · Working with organizations across the US, UK and Europe
              </p>
            </Reveal>
          </div>

          {/* Visual */}
          <Reveal delay={120} className="lg:pl-4">
            <HeroVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
