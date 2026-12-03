import { z } from "zod";

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().trim().min(3, "Necessita de 3 caracteres ou mais."),
});

export const registerSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(3, "Necessita de no minimo 3 caracteres ou mais.")
    .trim(),
  confirmPassword: z.string(),
});

export const forgetSchema = z.object({
  email: z.email(),
});

export type loginSchemaZod = z.infer<typeof loginSchema>;
export type registerSchemaZod = z.infer<typeof registerSchema>;
export type forgetSchemaZod = z.infer<typeof forgetSchema>;
