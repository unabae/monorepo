import { z } from "zod";

// Sign up schema is the actual Zod schema object you use at runtime to validate incoming data
// SignUpForm is the TypeScript type inferred from the signUpSchema for type safety

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type SignUpForm = z.infer<typeof signUpSchema>;
