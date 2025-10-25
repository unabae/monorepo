import { z } from "zod";

// Sign in schema is the actual Zod schema object you use at runtime to validate incoming data
// SignInForm is the TypeScript type inferred from the signInSchema for type safety

export const signInSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type SignInForm = z.infer<typeof signInSchema>;
