const { z } = require("zod");

const postSchema = z.object({
    title: z.string().trim().min(1, "El campo debe incluir un titulo").max(200),
    completed: z.boolean("Ingrese true o false"),
    id: z.coerce.number().int("Ingrese un parametro valido"),
    orgId: z.coerce.number().int("Ingrese un numero valido")
});

const registerSchema = z.object({
    name: z.string().trim().min(1, "Ingrese un nombre valido"), 
    email: z.email("Ingrese un email valido"), 
    password: z.string().trim().min(8, "Ingrese una contraseña valida de 8 caracteres"), 
    organization_name: z.string().trim().min(1, "Ingrese un nombre valido")
});

module.exports = {
    postSchema,
    registerSchema
}