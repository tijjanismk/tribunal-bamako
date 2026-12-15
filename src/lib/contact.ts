import { z } from "zod";
import { contact } from "@/content/contact";
export const contactSchema = z.object({
  first: z.string().trim().min(1).max(100),
  last: z.string().trim().min(1).max(100),
  email: z.email().max(254),
  subject: z.enum(contact.subjects),
  message: z.string().trim().min(1).max(5000),
  website: z.string().max(250).default(""),
});
