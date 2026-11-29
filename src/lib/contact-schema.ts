import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{9,22}$/),
  message: z.string().trim().min(5).max(2000),
  website: z.string().max(0).default(""),
});
