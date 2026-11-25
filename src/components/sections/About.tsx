import { Layers, Rocket, Sparkles, Wrench } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    title: "Purpose-driven technology",
    description:
      "Every system we build is measured against your mission, not against a feature list.",
    icon: Sparkles,
  },
  {
    title: "Practical digital solutions",
    description:
      "Tools your team will actually use, designed around how your organization really works.",
    icon: Wrench,
  },
  {
    title: "Scalable systems",
    description:
      "Architecture that holds steady as programmes, regions and data volumes grow.",
    icon: Layers,
  },
  {
    title: "Technology that supports growth",
    description:
      "Platforms that free up capacity, so more of your resource reaches the cause.",
    icon: Rocket,
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-y relative"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-16">
          {/* Statement */}
          <div className="flex flex-col items-start">
            <Reveal>
              <Eyebrow>About CauseVille</Eyebrow>
            </Reveal>

            <Reveal delay={60}>
              <h2 id="about-heading" className="text-h2 mt-5 text-ink">
                Technology should empower{" "}
                <span className="text-gradient-brand">every mission.</span>
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <p className="text-lead mt-6 text-muted">
                {siteConfig.name} exists to put serious engineering behind
                organizations working toward meaningful social change. We build
                the websites, platforms, integrations and automation that let
                nonprofits spend less time fighting their tools and more time
                on the work that matters.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-5 text-base leading-relaxed text-muted">
                We are a brand by{" "}
                <a
                  href={siteConfig.parentCompanyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary-600 underline decoration-primary-200 underline-offset-4 transition-colors hover:text-primary-700 hover:decoration-primary-400"
                >
                  {siteConfig.parentCompany}
                </a>
                , which means our nonprofit work is backed by an established
                engineering and education practice — the same teams, the same
                standards, focused entirely on the social-impact sector.
              </p>
            </Reveal>
          </div>

          {/* Pillars */}
          <ul className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <Reveal as="li" key={pillar.title} delay={index * 80}>
                <div className="group h-full rounded-2xl border border-line bg-white p-6 shadow-subtle transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary-200 hover:shadow-card motion-safe:hover:-translate-y-1">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors duration-300 group-hover:bg-gradient-action group-hover:text-white">
                    <pillar.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-h3 mt-5 text-ink">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
