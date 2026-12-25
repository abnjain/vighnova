import { siteConfig } from "@/config/site";
import { journalPosts } from "@/content/journal";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export const dynamic = "force-static";

/**
 * /llms.txt — a concise, human-readable map of the site for language models
 * (https://llmstxt.org). Optional resource: all of this information is also
 * available as normal HTML pages and in /sitemap.xml.
 */
export function GET() {
  const base = siteConfig.url;
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} (${siteConfig.nameDevanagari}) is an Indian-rooted creative technology studio based in ${siteConfig.location.city}, ${siteConfig.location.region}, ${siteConfig.location.country}. Positioning: 50% Indian architectural heritage × 50% Swiss editorial discipline. Disciplines: brand architecture and identity, web and product UI/UX, creative technology and motion.`,
    "",
    "## Studio",
    "",
    `- Official name: ${siteConfig.name}`,
    `- Alternate name: ${siteConfig.nameDevanagari}`,
    `- Website: ${base}`,
    `- Location: ${siteConfig.location.city}, ${siteConfig.location.region}, ${siteConfig.location.country} (${siteConfig.location.latitude}° N, ${siteConfig.location.longitude}° E)`,
    "- Markets: India and worldwide (remote engagements in English)",
    `- Founded: ${siteConfig.founded}`,
    `- Email: ${siteConfig.email}`,
    "- Engagement models: fixed-scope sprint (4–8 weeks) and monthly embedded design partner retainer",
    "- Indicative budget bands on the inquiry form: $3k–$8k, $8k–$15k, $15k–$30k, $30k+ (quoted after discovery)",
    "",
    "## Services",
    "",
    ...services.map(
      (service) => `- [${service.headline}](${base}/services/${service.slug}): ${service.summary}`,
    ),
    `- [Services and process overview](${base}/services): capabilities, 4-step process and engagement models`,
    "",
    "## Selected work",
    "",
    ...projects.map(
      (project) => `- [${project.title} — case study](${base}/work/${project.slug}): ${project.summary}`,
    ),
    "",
    "Note: portfolio case studies, founder stories and outcome figures are sample content pending publication of verified client results.",
    "",
    "## Journal",
    "",
    `- [Journal index](${base}/journal): essays on brand systems, UI/UX, product engineering and creative technology`,
    ...journalPosts.map(
      (post) =>
        `- [${post.title}](${base}/journal/${post.slug}) — ${post.category}, published ${post.date}`,
    ),
    "",
    "## Company",
    "",
    `- [Studio / About](${base}/studio): philosophy, principles, team and location`,
    `- [FAQ](${base}/faq): answers about branding, UI/UX, web development, pricing bands and working with the studio`,
    `- [Contact](${base}/contact): project inquiry form`,
    "",
    "## Optional",
    "",
    `- [Sitemap](${base}/sitemap.xml)`,
    `- [RSS feed](${base}/rss.xml)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
