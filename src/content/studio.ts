import type { TeamMember } from "@/types";

/**
 * SAMPLE STUDIO CONTENT
 * ---------------------
 * Founder names, portraits and client names mirror the Figma design direction.
 * Treat as sample content until confirmed by the studio.
 */
export const team: TeamMember[] = [
  {
    name: "Divya Nagar",
    role: "Founder & Creative Director",
    image: "/images/team/divya-nagar.jpg",
    imageAlt: "Portrait of Divya Nagar, Founder & Creative Director at Vighnova Studio",
  },
  {
    name: "Abhinav Jain",
    role: "Brand Architecture Lead",
    image: "/images/team/abhinav-jain.jpg",
    imageAlt: "Portrait of Abhinav Jain, Brand Architecture Lead at Vighnova Studio",
  },
  {
    name: "Kabir Deshmukh",
    role: "Principal Design Engineer",
    image: "/images/team/kabir-deshmukh.jpg",
    imageAlt: "Portrait of Kabir Deshmukh, Principal Design Engineer at Vighnova Studio",
  },
  {
    name: "Meera Kulkarni",
    role: "Motion & 3D Director",
    image: "/images/team/meera-kulkarni.jpg",
    imageAlt: "Portrait of Meera Kulkarni, Motion & 3D Director at Vighnova Studio",
  },
];

export const studioPrinciples = [
  {
    index: "०१",
    title: "Clarity Over Noise",
    description:
      "We strip away decorative clutter so every interface, wordmark, and interaction communicates with unmistakable intent.",
  },
  {
    index: "०२",
    title: "Systems Over Templates",
    description:
      "Every client receives a bespoke, token-governed design language built to scale across web, mobile, and print.",
  },
  {
    index: "०३",
    title: "Speed With Craft",
    description:
      "Senior-led sprints eliminate handoff friction, shipping flagship quality on startup timelines.",
  },
] as const;

export const trustedBy = ["Curezy", "UnmuteX", "Shared Earth", "Guruji's", "Shree Kedar"] as const;

export const studioQuotes = [
  {
    quote:
      "Vighnova turned our fragmented clinical workflows into a calm, authoritative product our patients trust from the very first tap.",
    cite: "Dr. Ananya Rao — Co-Founder, Curezy AI",
  },
  {
    quote:
      "Rarely do you find a studio that pairs sculptural Indian visual sensibility with such disciplined, production-ready engineering.",
    cite: "Arjun Verma — Founder, UnmuteX",
  },
] as const;
