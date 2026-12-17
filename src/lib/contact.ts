import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(120),
  email: z.email("Enter a valid email").max(200),
  organization: z.string().trim().max(160).optional().default(""),
  interest: z.enum(["Investor", "Anchor client", "Energy partner", "EPC / supplier", "Other"]),
  message: z.string().trim().min(10, "Message is too short").max(4000),
  /** Honeypot: must stay empty. */
  website: z.string().max(0).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
}

/** True only when a server-side delivery target is configured. */
export function isContactConfigured(env: Readonly<Record<string, string | undefined>> = process.env): boolean {
  const url = env.CONTACT_WEBHOOK_URL;
  if (!url) return false;
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}
