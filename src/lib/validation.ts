import { z } from "zod";

export const PROJECT_TYPES = [
  "Brand Identity",
  "Website Design",
  "Product UI/UX",
  "Design System",
  "Packaging",
  "Motion & 3D",
] as const;

export const BUDGETS = ["$3k – $8k", "$8k – $15k", "$15k – $30k", "$30k+"] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];
export type Budget = (typeof BUDGETS)[number];

/** Strip control characters and trim. Keeps newlines in long-form copy. */
export function sanitizeText(value: string, { multiline = false } = {}): string {
  const pattern = multiline ? /[^\P{C}\n\t]/gu : /[^\P{C}\t]/gu;
  return value.replace(pattern, "").trim();
}

export const contactSchema = z.object({
  name: z
    .string()
    .transform((value) => sanitizeText(value))
    .pipe(z.string().min(2, "Please tell us your name.").max(80, "Name is too long.")),
  email: z
    .string()
    .transform((value) => sanitizeText(value).toLowerCase())
    .pipe(z.string().email("Please enter a valid work email.").max(200)),
  company: z
    .string()
    .transform((value) => sanitizeText(value))
    .pipe(z.string().max(200, "Company or website is too long."))
    .optional()
    .default(""),
  projectType: z.enum(PROJECT_TYPES, { message: "Please choose what we are building." }),
  budget: z.enum(BUDGETS, { message: "Please choose an estimated budget range." }),
  message: z
    .string()
    .transform((value) => sanitizeText(value, { multiline: true }))
    .pipe(
      z
        .string()
        .min(20, "Tell us a little more about the project (at least 20 characters).")
        .max(4000, "Please keep the brief under 4000 characters."),
    ),
  timeline: z
    .string()
    .transform((value) => sanitizeText(value))
    .pipe(z.string().max(120))
    .optional()
    .default(""),
  /** Honeypot — must stay empty. */
  website: z.string().max(0, "Spam detected.").optional().default(""),
});

export type ContactPayload = z.infer<typeof contactSchema>;
export type ContactInput = z.input<typeof contactSchema>;

export function contactPayloadToText(payload: ContactPayload): string {
  return [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company / Website: ${payload.company || "—"}`,
    `Project type: ${payload.projectType}`,
    `Budget: ${payload.budget}`,
    `Timeline: ${payload.timeline || "—"}`,
    "",
    "Project goals & timeline:",
    payload.message,
  ].join("\n");
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
