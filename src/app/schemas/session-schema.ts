import z from "zod"

export const sessionSchema = z.object({
    email: z.string()
        .trim()
        .toLowerCase()
        .min(1, { message: "Digite seu e-mail" })
        .email({ message: "Digite corretamente o e-mail" }),
    password: z.string()
        .min(1, { message: "Digite sua senha" })
})