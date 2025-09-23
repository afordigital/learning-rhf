import z from "zod";

export const schema = z.object({
  name: z.string().min(1, "El nombre es obligatorio").min(2, "Mínimo 2 letras"),
  number: z
    .string()
    .regex(/^[0-9]+$/, "Solo números")
    .min(5, "Debe tener al menos 5 dígitos"),
  email: z.email("Email inválido"),
  location: z.string("Location inválida"),
  role: z.string("Puesto inválido"),
  companies: z.array(z.string()),
  experience: z.int(),
});
