import type { Author } from "@/types";

/**
 * Author entities for journal essays.
 * SAMPLE CONTENT — replace names, roles and bios with verified studio staff
 * before launch. No credentials, external profiles or awards are asserted.
 */
export const authors: Author[] = [
  {
    slug: "divya-sharma",
    name: "Divya Sharma",
    role: "Founder & Creative Director — Indore",
    bio: "Divya leads brand architecture and creative direction at Vighnova Studio, shaping identity systems that pair Indian architectural geometry with Swiss editorial discipline.",
    avatar: "/images/studio/divya-sharma.jpg",
  },
  {
    slug: "arjun-rao",
    name: "Arjun Rao",
    role: "Product Design Lead — Indore",
    bio: "Arjun leads UI/UX engagements at Vighnova Studio, focusing on calm, high-stakes product flows, design systems and clarity-first interface design.",
  },
  {
    slug: "meera-nair",
    name: "Meera Nair",
    role: "Motion & 3D Director — Indore",
    bio: "Meera directs motion and 3D work at Vighnova Studio, where kinetic typography and restrained transitions support rather than compete with content.",
  },
];

export function getAuthor(slug: string): Author {
  return (
    authors.find((author) => author.slug === slug) ?? {
      slug: "studio",
      name: "Vighnova Studio",
      role: "Editorial team",
      bio: "Editorial notes from the Vighnova Studio collective in Indore, India.",
    }
  );
}
