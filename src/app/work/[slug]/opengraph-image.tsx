import { getProject, projects } from "@/content/projects";
import { brandOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = "Vighnova Studio case study";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  return brandOgImage({
    eyebrow: "Case Study",
    title: project?.headline ?? "Vighnova Studio",
    subtitle: project?.summary ?? "Brand identity, UI/UX and creative web engineering.",
  });
}
