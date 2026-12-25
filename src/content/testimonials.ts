import type { Testimonial } from "@/types";

/**
 * SAMPLE CLIENT STORIES
 * ---------------------
 * The founder stories and outcome metrics below are sample content reproduced
 * from the Figma direction. Replace with verified, approved client stories and
 * metrics before launch — see `isSample` on each entry.
 */
export const testimonials: Testimonial[] = [
  {
    index: "०१",
    client: "Curezy Health",
    category: "AI Health",
    metric: "+42% patient bookings",
    quote:
      "Vighnova rebuilt our entire patient triage and tele-consult flow in six weeks. Booking completion jumped 42% in the first month.",
    shortQuote: "Booking completion jumped 42% in the first month post-launch.",
    author: "Aarav Mehta",
    role: "Co-Founder & CEO — Curezy Health",
    duration: "०१:०२ / ०२:४५",
    thumbnail: "/images/home/thumb-curezy.svg",
    thumbnailAlt: "Curezy Health patient dashboard preview",
    featuredImage: "/images/home/review-curezy.jpg",
    featuredImageAlt:
      "Curezy Health founder video review frame showing the clinical dashboard on a laptop and phone",
    caseStudySlug: "curezy",
  },
  {
    index: "०२",
    client: "Urban Chauffeur",
    category: "Mobility",
    metric: "Luxury booking parity",
    quote:
      "The dark editorial booking app elevated our fleet to true luxury parity. Every ride now feels considered before the car even arrives.",
    shortQuote: "The dark editorial booking app elevated our fleet to true luxury parity.",
    author: "Nikhil Bansal",
    role: "Founder — Urban Chauffeur",
    duration: "०१:५८ / ०३:१०",
    thumbnail: "/images/home/review-urban-chauffeur.jpg",
    thumbnailAlt: "Urban Chauffeur mobile booking app preview",
    featuredImage: "/images/work/urban-chauffeur.jpg",
    featuredImageAlt: "Urban Chauffeur mobile app screens above stepped obsidian stone",
    caseStudySlug: "urban-chauffeur",
  },
  {
    index: "०३",
    client: "UnmuteX",
    category: "Creator Tech",
    metric: "Senior-led, zero handoffs",
    quote:
      "Senior-led from day one. Zero handoffs, pure craft and velocity — the editorial platform shipped faster than our own roadmap.",
    shortQuote: "Senior-led from day one. Zero handoffs, pure craft and velocity.",
    author: "Arjun Verma",
    role: "Founder — UnmuteX",
    duration: "०३:१२ / ०४:०५",
    thumbnail: "/images/home/review-unmutex.jpg",
    thumbnailAlt: "UnmuteX editorial web platform preview",
    featuredImage: "/images/work/unmutex.jpg",
    featuredImageAlt: "UnmuteX editorial platform on a studio monitor",
    caseStudySlug: "unmutex",
  },
];
