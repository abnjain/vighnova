import { getService, services } from "@/content/services";
import { brandOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = "Vighnova Studio service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  return brandOgImage({
    eyebrow: "Capabilities",
    title: service?.headline ?? "End-to-end design & digital engineering",
    subtitle: service?.summary ?? "Brand identity, UI/UX and creative technology.",
  });
}
