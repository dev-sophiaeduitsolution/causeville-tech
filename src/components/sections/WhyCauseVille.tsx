import { differentiators } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyCauseVille() {
  return (
    <section
      id="why-causeville"
      aria-labelledby="why-heading"
      className="section-y relative"
    >
      <div className="container-page">
        <SectionHeading
          headingId="why-heading"
          eyebrow="Why CauseVille Tech"
          title={
            <>
              A technology partner that understands{" "}
              <span className="text-gradient-brand">the sector.</span>
            </>
          }
          description="Nonprofits run on tight budgets, small teams and high accountability. Everything below follows from taking that seriously."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % 3) * 80}>
              <div className="group relative h-full bg-white p-7 transition-colors duration-300 hover:bg-surface-2 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-action transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-surface-3 text-ink-soft transition-[background-color,color] duration-300 group-hover:bg-gradient-action group-hover:text-white">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>

                <h3 className="text-h3 mt-5 text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
