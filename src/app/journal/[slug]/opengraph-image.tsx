import { getJournalPost, journalPosts } from "@/content/journal";
import { brandOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = "Vighnova Studio journal essay";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  return brandOgImage({
    eyebrow: post ? `Journal — ${post.category}` : "Journal",
    title: post?.title ?? "Notes on craft.",
    subtitle: post?.excerpt ?? "Essays on design, brand systems and creative technology.",
  });
}
