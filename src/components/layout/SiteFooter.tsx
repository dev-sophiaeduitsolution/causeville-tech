import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import {
  allServices,
  contactDetails,
  legalLinks,
  navItems,
  siteConfig,
  socialLinks,
} from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { CopyrightYear } from "@/components/ui/CopyrightYear";

export function SiteFooter() {
  const featuredServices = allServices.slice(0, 6);

  const hasDirectDetails = Boolean(
    contactDetails.email || contactDetails.phone || contactDetails.address,
  );

  return (
    <footer className="relative overflow-hidden border-t border-line bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-60"
      />

      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)] lg:gap-16">
          {/* Brand */}
          <div className="flex flex-col items-start">
            <Logo idPrefix="footer" showTagline markClassName="h-9" />

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.name} builds websites, platforms, integrations and
              automation for nonprofits, NGOs, charities and foundations —
              technology that helps mission-driven teams do more with what they
              have.
            </p>

            <p className="mt-6 text-sm text-muted-soft">
              A Brand by{" "}
              <a
                href={siteConfig.parentCompanyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-muted transition-colors hover:text-primary-700"
              >
                {siteConfig.parentCompany}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </p>

            {socialLinks.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs font-semibold text-muted transition-colors hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                    >
                      {social.label}
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Link columns */}
          <div className="grid gap-8 sm:grid-cols-3">
            <nav aria-labelledby="footer-nav-heading">
              <h2
                id="footer-nav-heading"
                className="text-xs font-bold tracking-[0.12em] text-ink uppercase"
              >
                Navigate
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-primary-700"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-services-heading">
              <h2
                id="footer-services-heading"
                className="text-xs font-bold tracking-[0.12em] text-ink uppercase"
              >
                Services
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {featuredServices.map((service) => (
                  <li key={service.slug}>
                    <a
                      href="#services"
                      className="text-sm text-muted transition-colors hover:text-primary-700"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#services"
                    className="text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
                  >
                    All services
                  </a>
                </li>
              </ul>
            </nav>

            <div>
              <h2 className="text-xs font-bold tracking-[0.12em] text-ink uppercase">
                Get in touch
              </h2>

              {hasDirectDetails ? (
                <ul className="mt-4 flex flex-col gap-3 text-sm">
                  {contactDetails.email ? (
                    <li className="flex items-start gap-2.5">
                      <Mail
                        className="mt-0.5 size-4 shrink-0 text-primary-500"
                        aria-hidden="true"
                      />
                      <a
                        href={`mailto:${contactDetails.email}`}
                        className="text-muted transition-colors hover:text-primary-700"
                      >
                        {contactDetails.email}
                      </a>
                    </li>
                  ) : null}
                  {contactDetails.phone ? (
                    <li className="flex items-start gap-2.5">
                      <Phone
                        className="mt-0.5 size-4 shrink-0 text-primary-500"
                        aria-hidden="true"
                      />
                      <a
                        href={`tel:${contactDetails.phone.replace(/[^+\d]/g, "")}`}
                        className="text-muted transition-colors hover:text-primary-700"
                      >
                        {contactDetails.phone}
                      </a>
                    </li>
                  ) : null}
                  {contactDetails.address ? (
                    <li className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-primary-500"
                        aria-hidden="true"
                      />
                      <span className="text-muted">{contactDetails.address}</span>
                    </li>
                  ) : null}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  The quickest way to reach us is the{" "}
                  <a
                    href="#contact"
                    className="font-semibold text-primary-600 transition-colors hover:text-primary-700"
                  >
                    enquiry form
                  </a>
                  . It goes straight to the team.
                </p>
              )}

              <h2 className="mt-8 text-xs font-bold tracking-[0.12em] text-ink uppercase">
                Legal
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-primary-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-soft">
            © <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-soft">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
