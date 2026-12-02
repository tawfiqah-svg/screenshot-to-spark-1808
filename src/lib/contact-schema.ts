import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Please keep your name under 100 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(30).regex(/^\+?[\d\s().-]+$/, "Please enter a valid phone number."),
  message: z.string().trim().max(2000, "Please keep your message under 2,000 characters."),
});