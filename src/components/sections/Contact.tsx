import { Clock, Globe2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import { contactDetails } from "@/config/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const assurances = [
  {
    title: "A real reply, from a real engineer",
    description:
      "Your enquiry reaches the team who would actually do the work — not a sales queue.",
    icon: Clock,
  },
  {
    title: "An honest read on fit",
    description:
      "If we're not the right partner for what you need, we'll say so and point you onward.",
    icon: ShieldCheck,
  },
  {
    title: "Wherever you operate",
    description:
      "We work with organizations across the US, UK and Europe, and further afield.",
    icon: Globe2,
  },
];

export function Contact() {
  const hasDirectDetails = Boolean(
    contactDetails.email || contactDetails.phone || contactDetails.address,
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-y relative overflow-hidden bg-surface-2"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(43,75,254,0.07),transparent)]"
      />

      <div className="container-page">
        <SectionHeading
          headingId="contact-heading"
          eyebrow="Contact"
          title={
            <>
              Tell us about your{" "}
              <span className="text-gradient-brand">mission.</span>
            </>
          }
          description="Share a little about your organization and what you're trying to solve. We'll come back to you with a considered response."
        />

        <div className="mt-14 grid gap-8 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
          {/* Supporting column */}
          <Reveal className="flex flex-col gap-4">
            <ul className="flex flex-col gap-4">
              {assurances.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-subtle sm:p-6"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <item.icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[0.9375rem] font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Direct details appear only once real values are configured. */}
            {hasDirectDetails ? (
              <div className="rounded-2xl border border-line bg-white p-5 shadow-subtle sm:p-6">
                <h3 className="text-[0.9375rem] font-semibold text-ink">
                  Prefer to reach us directly?
                </h3>
                <ul className="mt-4 flex flex-col gap-3 text-sm">
                  {contactDetails.email ? (
                    <li className="flex items-center gap-3">
                      <Mail
                        className="size-4 shrink-0 text-primary-500"
                        aria-hidden="true"
                      />
                      <a
                        href={`mailto:${contactDetails.email}`}
                        className="font-medium text-ink-soft hover:text-primary-700"
                      >
                        {contactDetails.email}
                      </a>
                    </li>
                  ) : null}
                  {contactDetails.phone ? (
                    <li className="flex items-center gap-3">
                      <Phone
                        className="size-4 shrink-0 text-primary-500"
                        aria-hidden="true"
                      />
                      <a
                        href={`tel:${contactDetails.phone.replace(/[^+\d]/g, "")}`}
                        className="font-medium text-ink-soft hover:text-primary-700"
                      >
                        {contactDetails.phone}
                      </a>
                    </li>
                  ) : null}
                  {contactDetails.address ? (
                    <li className="flex items-center gap-3">
                      <MapPin
                        className="size-4 shrink-0 text-primary-500"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-ink-soft">
                        {contactDetails.address}
                      </span>
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}
          </Reveal>

          {/* Form */}
          <Reveal delay={80}>
            <div className="rounded-[1.5rem] border border-line bg-white p-6 shadow-card sm:p-8 lg:p-9">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
