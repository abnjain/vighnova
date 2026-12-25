import { siteConfig } from "@/config/site";
import { getAuthor } from "@/content/authors";
import { journalPosts } from "@/content/journal";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** RSS 2.0 feed for the journal — helps readers and crawlers discover new essays. */
export function GET() {
  const base = siteConfig.url;
  const sorted = [...journalPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
  const lastBuild = sorted[0] ? new Date(`${sorted[0].dateModified}T00:00:00Z`) : new Date();

  const items = sorted
    .map((post) => {
      const url = `${base}/journal/${post.slug}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <dc:creator>${escapeXml(getAuthor(post.authorSlug).name)}</dc:creator>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(siteConfig.name)} — Journal</title>
    <link>${base}/journal</link>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Essays and field notes on brand systems, UI/UX, product engineering and creative technology from ${escapeXml(siteConfig.name)}, ${escapeXml(siteConfig.location.city)}.</description>
    <language>en-in</language>
    <lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
