import { brandOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = "Vighnova Studio — creative technology, branding and UI/UX studio in Indore, India";
export const size = ogSize;
export const contentType = ogContentType;

export default function OpengraphImage() {
  return brandOgImage({
    eyebrow: "Design. Systems. Growth.",
    title: "Vighnova Studio",
    subtitle:
      "An Indian-rooted creative technology studio in Indore — brand identity, UI/UX product design and creative web engineering for ambitious brands.",
  });
}
