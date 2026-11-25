import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function CallToAction() {
  return (
    <section aria-labelledby="cta-heading" className="section-y">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-ink px-6 py-14 sm:rounded-[2.25rem] sm:px-12 sm:py-20 lg:px-16">
            {/* Brand light, kept subtle so the type stays the hero */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -top-28 -left-20 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(43,75,254,0.5),transparent_62%)] blur-2xl" />
              <div className="absolute -right-24 -bottom-32 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(135,81,253,0.42),transparent_62%)] blur-2xl" />
              <div className="absolute top-1/2 left-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(13,178,253,0.18),transparent_66%)] blur-2xl" />
            </div>

            <div className="relative flex flex-col items-center text-center">
              <Eyebrow tone="dark">Start the conversation</Eyebrow>

              <h2
                id="cta-heading"
                className="text-h2 mt-6 max-w-3xl text-white"
              >
                Your Mission Deserves Better Technology.
              </h2>

              <p className="text-lead mt-5 max-w-2xl text-white/70">
                Let&rsquo;s build digital solutions that help your organization
                do more, reach further, and create lasting impact.
              </p>

              <div className="mt-9">
                <ButtonLink href="#contact" variant="inverse" size="lg">
                  Start a Conversation
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>

              <p className="mt-6 text-sm text-white/50">
                Tell us about your organization and we&rsquo;ll come back with a
                straight answer on fit, approach and next steps.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
