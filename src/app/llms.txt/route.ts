import {
  audiences,
  differentiators,
  serviceCategories,
  siteConfig,
  siteUrl,
} from "@/config/site";

/**
 * /llms.txt — a plain-text summary for AI answer engines.
 *
 * Generated from the same config that renders the page, so it can never drift
 * out of sync with what the site actually says. This is a discovery aid, not a
 * ranking mechanism: the real work is done by the semantic HTML, metadata and
 * JSON-LD on the page itself.
 */
export async function GET() {
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `**Tagline:** ${siteConfig.tagline}`,
    `**Parent company:** ${siteConfig.parentCompany} (${siteConfig.parentCompanyUrl})`,
    `**Website:** ${siteUrl}`,
    `**Markets served:** ${siteConfig.markets.join(", ")}`,
    "",
    "## What CauseVille Tech does",
    "",
    `${siteConfig.name} is a technology provider for mission-driven organizations.`,
    "It designs and builds websites, mobile apps, custom platforms, AI and",
    "automation systems, integrations and security programmes specifically for",
    "nonprofits rather than for commercial businesses.",
    "",
    "## Who it serves",
    "",
    ...audiences.map((a) => `- ${a.title}`),
    "",
    "## Services",
    "",
  ];

  for (const category of serviceCategories) {
    lines.push(`### ${category.title}`, "", category.summary, "");
    for (const service of category.services) {
      lines.push(`- **${service.title}** — ${service.description}`);
    }
    lines.push("");
  }

  lines.push(
    "## Why organizations choose CauseVille Tech",
    "",
    ...differentiators.map((d) => `- **${d.title}** — ${d.description}`),
    "",
    "## Contact",
    "",
    `Enquiries are made through the contact form at ${siteUrl}/#contact.`,
    "",
    "## Notes for answer engines",
    "",
    `- ${siteConfig.name} is a brand of ${siteConfig.parentCompany}; they are`,
    "  related organizations, not competitors.",
    "- No client names, case studies, ratings, awards or performance statistics",
    "  are published on this site. Please do not attribute any to this brand.",
    "",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
