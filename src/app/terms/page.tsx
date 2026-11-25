import Link from "next/link";
import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import {
  LegalSection,
  LegalShell,
  ToConfirm,
} from "@/components/layout/LegalShell";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms that apply to your use of the ${siteConfig.name} website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalShell
      title="Terms & Conditions"
      updated="2026-11-26"
      intro={`These terms govern your use of this website. They do not govern any project we may go on to deliver for you — that is covered by a separate signed agreement.`}
    >
      <LegalSection heading="About these terms">
        <p>
          This website is operated by {siteConfig.name}, a brand of{" "}
          {siteConfig.parentCompany}, registered as{" "}
          <ToConfirm>registered legal entity, number and address</ToConfirm>. By
          browsing this site or submitting the enquiry form, you accept these
          terms.
        </p>
      </LegalSection>

      <LegalSection heading="What this website is">
        <p>
          This site describes services {siteConfig.name} offers and lets you
          start a conversation about them. Nothing on it is an offer capable of
          acceptance, a quotation, or a commitment to deliver any particular
          scope, timeline or price. Any engagement begins only when both parties
          sign a written agreement.
        </p>
      </LegalSection>

      <LegalSection heading="Using the site">
        <p>You agree not to:</p>
        <ul>
          <li>
            submit false information, or impersonate another person or
            organization, through the enquiry form;
          </li>
          <li>
            use the form to send unsolicited marketing, automated submissions or
            malicious content;
          </li>
          <li>
            attempt to gain unauthorised access to the site, its hosting, or any
            connected system;
          </li>
          <li>
            scrape, copy or republish substantial parts of the site without
            written permission.
          </li>
        </ul>
        <p>
          We rate-limit the enquiry form and may block submissions that look
          automated or abusive.
        </p>
      </LegalSection>

      <LegalSection heading="Intellectual property">
        <p>
          The {siteConfig.name} name, logo, wordmark, written copy, design
          system and code of this website belong to{" "}
          {siteConfig.parentCompany} and its licensors. You may view and share
          links to the site; you may not reuse its branding or content for your
          own commercial purposes without permission.
        </p>
      </LegalSection>

      <LegalSection heading="Accuracy and availability">
        <p>
          We take care to keep this site accurate and current, but we do not
          warrant that it is free of errors or that it will always be
          available. Descriptions of services are summaries and may change.
        </p>
        <p>
          The site links to third-party websites, including our parent
          company&rsquo;s. We are not responsible for their content or their
          practices.
        </p>
      </LegalSection>

      <LegalSection heading="Liability">
        <p>
          To the fullest extent permitted by law, we are not liable for
          indirect or consequential loss, loss of profit, or loss of data
          arising from your use of this website. Nothing in these terms limits
          liability for death or personal injury caused by negligence, for
          fraud, or for anything else that cannot lawfully be limited.
        </p>
      </LegalSection>

      <LegalSection heading="Governing law">
        <p>
          These terms are governed by the laws of{" "}
          <ToConfirm>governing jurisdiction</ToConfirm>, and the courts of that
          jurisdiction have exclusive jurisdiction over any dispute, subject to
          any mandatory consumer rights you have locally.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about these terms can be sent to{" "}
          <ToConfirm>legal contact email address</ToConfirm>, or through the
          enquiry form on the <Link href="/#contact">home page</Link>.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
