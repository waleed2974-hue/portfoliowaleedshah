import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: z.email("Enter an email address like name@example.com.").max(160),
  message: z
    .string()
    .trim()
    .min(20, "Write at least 20 characters so I know how to help.")
    .max(3000),
});

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string[]>>;
  values?: { name: string; email: string; message: string };
};
