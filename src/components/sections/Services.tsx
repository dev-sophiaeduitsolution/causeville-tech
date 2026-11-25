import { ArrowRight } from "lucide-react";

import { serviceCategories } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-y relative overflow-hidden bg-surface-2"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(43,75,254,0.07),transparent)]"
      />

      <div className="container-page">
        <SectionHeading
          headingId="services-heading"
          eyebrow="What we do"
          title={
            <>
              Technology services, repositioned for{" "}
              <span className="text-gradient-brand">social impact.</span>
            </>
          }
          description="The full engineering capability of our parent practice, shaped around how nonprofits, charities and foundations actually operate."
        />

        <div className="mt-14 flex flex-col gap-14 sm:mt-16 lg:gap-16">
          {serviceCategories.map((category, categoryIndex) => (
            <div key={category.id}>
              <Reveal>
                <div className="flex flex-col gap-2 border-l-2 border-primary-200 pl-5 sm:pl-6">
                  <span className="text-xs font-bold tracking-[0.14em] text-primary-600 uppercase">
                    {String(categoryIndex + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                    {category.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {category.summary}
                  </p>
                </div>
              </Reveal>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {category.services.map((service, index) => (
                  <Reveal as="li" key={service.slug} delay={index * 70}>
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-subtle transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary-200 hover:shadow-card motion-safe:hover:-translate-y-1.5">
                      {/* Gradient wash that fades in on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 -top-24 h-32 bg-[radial-gradient(ellipse_at_center,rgba(43,75,254,0.16),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />

                      <span className="relative inline-flex size-12 items-center justify-center rounded-xl border border-primary-100 bg-primary-50 text-primary-600 transition-[background-color,color,border-color] duration-300 group-hover:border-transparent group-hover:bg-gradient-action group-hover:text-white">
                        <service.icon className="size-5" aria-hidden="true" />
                      </span>

                      <h4 className="text-h3 relative mt-5 text-ink">
                        {service.title}
                      </h4>

                      <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                        {service.description}
                      </p>

                      <a
                        href="#contact"
                        className="relative mt-4 inline-flex min-h-6 items-center gap-1.5 py-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
                      >
                        <span>
                          Discuss this
                          <span className="sr-only"> service: {service.title}</span>
                        </span>
                        <ArrowRight
                          className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </article>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Reveal delay={80}>
          <p className="mt-14 text-center text-sm text-muted-soft">
            Need something that isn&rsquo;t listed?{" "}
            <a
              href="#contact"
              className="font-semibold text-primary-600 underline decoration-primary-200 underline-offset-4 transition-colors hover:text-primary-700 hover:decoration-primary-400"
            >
              Tell us what you&rsquo;re trying to solve
            </a>{" "}
            and we&rsquo;ll tell you honestly whether we can help.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
