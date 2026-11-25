import { audiences } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhoWeServe() {
  return (
    <section
      id="who-we-serve"
      aria-labelledby="serve-heading"
      className="section-y relative overflow-hidden bg-surface-2"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-72 bg-[radial-gradient(ellipse_55%_100%_at_50%_100%,rgba(135,81,253,0.08),transparent)]"
      />

      <div className="container-page">
        <SectionHeading
          headingId="serve-heading"
          eyebrow="Who we serve"
          title={
            <>
              Built for organizations that answer to{" "}
              <span className="text-gradient-brand">a cause.</span>
            </>
          }
          description="If your work is measured in outcomes rather than margin, you are who we build for."
        />

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
          {audiences.map((audience, index) => (
            <Reveal as="li" key={audience.title} delay={(index % 4) * 70}>
              <div className="group flex h-full flex-col items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-subtle transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary-200 hover:shadow-card motion-safe:hover:-translate-y-1 sm:p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-[background-color,color] duration-300 group-hover:bg-gradient-action group-hover:text-white">
                  <audience.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink sm:text-base">
                  {audience.title}
                </h3>
              </div>
            </Reveal>
          ))}

          {/* Closing tile — keeps the grid visually complete and invites the rest */}
          <Reveal as="li" delay={210}>
            <a
              href="#contact"
              className="group flex h-full flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-action p-5 text-white shadow-brand transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-1 hover:shadow-[0_18px_44px_-12px_rgba(43,75,254,0.6)] sm:p-6"
            >
              <span className="text-[0.9375rem] leading-snug font-semibold sm:text-base">
                Another kind of mission-driven organization?
              </span>
              <span className="text-sm font-medium text-white underline underline-offset-4">
                Talk to us
              </span>
            </a>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
