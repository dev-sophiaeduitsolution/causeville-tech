import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import {
  LegalSection,
  LegalShell,
  ToConfirm,
} from "@/components/layout/LegalShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects the information you submit through this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      updated="2026-11-26"
      intro={`This policy explains what ${siteConfig.name} does with the information you provide through this website.`}
    >
      <LegalSection heading="Who we are">
        <p>
          {siteConfig.name} is a brand of {siteConfig.parentCompany}. The data
          controller for information submitted through this website is{" "}
          <ToConfirm>registered legal entity name and address</ToConfirm>.
        </p>
      </LegalSection>

      <LegalSection heading="What we collect">
        <p>
          This website collects personal data in exactly one place: the enquiry
          form in the Contact section. When you submit it, we receive the
          information you typed into these fields:
        </p>
        <ul>
          <li>Your full name</li>
          <li>Your work email address</li>
          <li>Your organization&rsquo;s name</li>
          <li>Your country</li>
          <li>The service you selected</li>
          <li>The message you wrote</li>
        </ul>
        <p>
          Our server also records the IP address the submission came from and
          the time it was received. This is used solely to rate-limit the form
          and to identify abuse.
        </p>
        <p>
          We do not run advertising trackers, analytics scripts or third-party
          cookies on this site, and we do not build profiles of visitors.
        </p>
      </LegalSection>

      <LegalSection heading="How we use it">
        <p>
          We use what you send us to read your enquiry, reply to it, and
          continue that conversation if you want one. We do not sell your data,
          and we do not add you to a marketing list on the strength of an
          enquiry alone.
        </p>
        <p>
          Our lawful basis under the UK GDPR and EU GDPR is legitimate interest
          (responding to a business enquiry you initiated) and, where you ask
          us to follow up further, the steps taken at your request prior to
          entering a contract.
        </p>
      </LegalSection>

      <LegalSection heading="Who processes it">
        <p>
          Enquiries are delivered to our inbox by{" "}
          <a
            href="https://resend.com/legal/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resend
          </a>
          , our email delivery provider, and this website is hosted by{" "}
          <a
            href="https://vercel.com/legal/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vercel
          </a>
          . Both act as processors on our behalf. Your message will also sit in
          the mailbox we use to read it:{" "}
          <ToConfirm>email provider for the receiving inbox</ToConfirm>.
        </p>
        <p>
          These providers may process data outside your country. Where that
          happens, transfers are covered by the safeguards those providers
          publish, such as Standard Contractual Clauses.
        </p>
      </LegalSection>

      <LegalSection heading="How long we keep it">
        <p>
          Enquiry emails are retained for{" "}
          <ToConfirm>retention period, e.g. 24 months</ToConfirm> from your last
          contact with us, after which they are deleted. Rate-limiting records
          are held in server memory only and expire within an hour.
        </p>
      </LegalSection>

      <LegalSection heading="Your rights">
        <p>
          Depending on where you live, you may have the right to access a copy
          of your data, correct it, delete it, restrict or object to how we use
          it, or receive it in a portable format. You can also complain to your
          local data protection authority. In the UK that is the Information
          Commissioner&rsquo;s Office.
        </p>
        <p>
          To exercise any of these, contact{" "}
          <ToConfirm>privacy contact email address</ToConfirm>. We will respond
          within one month.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>
          This website sets no cookies and uses no browser storage. If that
          changes, for example if analytics are added later, this policy will
          be updated first and consent will be requested where the law requires
          it.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          If we change how we handle your information, we will update this page
          and the &ldquo;last updated&rdquo; date above.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
