import { z } from "zod";

import { allServices } from "@/config/site";

const serviceTitles = allServices.map((s) => s.title);

/**
 * Single source of truth for contact-form validation.
 *
 * Used by the browser (via @hookform/resolvers) **and** re-run on the server
 * in the route handler, so a crafted request cannot bypass the rules.
 */
export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name must be 80 characters or fewer."),

  email: z
    .string()
    .trim()
    .min(1, "Please enter your work email.")
    .max(160, "Email must be 160 characters or fewer.")
    .pipe(z.email("Please enter a valid email address.")),

  organization: z
    .string()
    .trim()
    .min(2, "Please enter your organization's name.")
    .max(120, "Organization must be 120 characters or fewer."),

  country: z
    .string()
    .trim()
    .min(2, "Please enter your country.")
    .max(60, "Country must be 60 characters or fewer."),

  service: z
    .string()
    .trim()
    .min(1, "Please choose the service you're interested in.")
    .refine(
      (value) => serviceTitles.includes(value) || value === "Something else",
      "Please choose one of the listed services.",
    ),

  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more — at least 20 characters.")
    .max(3000, "Message must be 3000 characters or fewer."),

  /**
   * Honeypot. Real people never see this field, so any value means a bot.
   *
   * Deliberately permissive here: rejecting it in the schema would return a
   * field error naming `company`, which tells a bot exactly which field is
   * the trap. The route handler inspects it instead and answers with the
   * ordinary success response, so an automated submitter learns nothing.
   */
  company: z.string().max(200).optional().default(""),

  /**
   * Milliseconds the form was on screen before submission, set by the client.
   * Submissions faster than a human could type are rejected server-side.
   */
  elapsedMs: z.coerce.number().int().nonnegative().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** The client never needs to supply these — they are anti-spam plumbing. */
export type ContactFormFields = Omit<ContactFormValues, "company" | "elapsedMs">;

/** Minimum time on-page, in ms, before a submission is considered human. */
export const MIN_FILL_TIME_MS = 3000;

/** Values as they leave the browser inputs (before coercion/defaults). */
export type ContactFormInput = z.input<typeof contactFormSchema>;
/** Values after parsing — what the submit handler and the server work with. */
export type ContactFormOutput = z.output<typeof contactFormSchema>;
