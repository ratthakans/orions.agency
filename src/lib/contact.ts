import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(8, "Please enter a phone number").max(20),
  company: z.string().trim().max(150),
  brief: z.string().trim().max(2000),
});

export type Inquiry = z.infer<typeof inquirySchema>;
