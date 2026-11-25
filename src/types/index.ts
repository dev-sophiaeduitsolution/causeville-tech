import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  /** Stable slug — also used as the value submitted by the contact form. */
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ServiceCategory = {
  id: string;
  title: string;
  summary: string;
  services: Service[];
};

export type Differentiator = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Audience = {
  title: string;
  icon: LucideIcon;
};

export type SocialLink = {
  label: string;
  href: string;
};

/** Shape of the JSON payload accepted by `POST /api/contact`. */
export type ContactApiResponse =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> };
