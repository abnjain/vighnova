import type { MetadataRoute } from "next";
import { isIndexable, siteConfig } from "@/config/site";

/**
 * Crawler policy.
 *
 * Search and answer-engine crawlers are explicitly allowed so the site can be
 * discovered in Google/Bing results and cited by AI search experiences:
 *   - Googlebot, Bingbot, Applebot, DuckDuckBot — search indexing;
 *   - OAI-SearchBot, ChatGPT-User — ChatGPT search + user-initiated fetches;
 *   - PerplexityBot, Perplexity-User — Perplexity search + user fetches;
 *   - Claude-SearchBot, Claude-User — Claude search + user fetches.
 *
 * Model-training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended,
 * CCBot, Meta-ExternalAgent) are handled separately so the studio can decide
 * independently: set AI_TRAINING_CRAWLERS=disallow to opt out of training
 * crawling while keeping search/answer eligibility intact.
 *
 * Private surfaces (/api/, /contact/received) are never crawled.
 */

const SEARCH_AND_ANSWER_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
];

const TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Meta-ExternalAgent",
];

const PRIVATE_PATHS = ["/api/", "/contact/received"];

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  const disallowTraining = process.env.AI_TRAINING_CRAWLERS === "disallow";

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      ...SEARCH_AND_ANSWER_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: PRIVATE_PATHS,
      })),
      ...TRAINING_CRAWLERS.map((userAgent) =>
        disallowTraining
          ? { userAgent, disallow: "/" }
          : { userAgent, allow: "/", disallow: PRIVATE_PATHS },
      ),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
