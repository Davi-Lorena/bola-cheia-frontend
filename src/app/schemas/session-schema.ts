import z from "zod"

export const sessionSchema = z.object({
    email: z.string().trim().toLowerCase().email({message: "Digite corretamente o e-mail"}),
    password: z.string()
})