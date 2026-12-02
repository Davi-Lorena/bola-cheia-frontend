import z from "zod"

export const createUserSchema = z.object({
    name: z.string().min(3, {message: "O nome deve ter no mínimo 3 caracteres"}).max(40, {message: "O nome deve ter no máximo 40 caracteres"}).trim(),
    email: z.string().trim().email({message: "E-mail obrigadório"}).toLowerCase(),
    password: z.string().trim().min(8, {message: "A senha deve ter pelo menos 8 caracteres"}).max(25, {message: "A senha deve ter pelo menos 8 caracteres"}).max(72, {message: "A senha deve ter no máximo 72 caracteres"})
})