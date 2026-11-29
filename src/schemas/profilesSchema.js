import Joi from "joi"

const idParamSchema = Joi.object({
    id: Joi.number().integer().positive().required().messages({
        "number.base": "El id del perfil debe ser un número",
        "number.integer": "El id del perfil debe ser un número entero",
        "number.positive": "El id del perfil debe ser un número positivo",
        "any.required": "El id del perfil es obligatorio"
    }),
})

const profileBodySchema = Joi.object({
    nombre: Joi.string().trim().min(2).max(50).required().messages({
        "string.base": "El nombre tiene que ser un texto",
        "string.min": "El nombre tiene que tener mínimo 2 caracteres",
        "string.max": "El nombre tiene que tener máximo 50 caracteres",
        "any.required": "El nombre es obligatorio"
    }),

    apellido: Joi.string().trim().min(2).max(50).required().messages({
        "string.base": "El apellido tiene que ser un texto",
        "string.min": "El apellido tiene que tener mínimo 2 caracteres",
        "string.max": "El apellido tiene que tener máximo 50 caracteres",
        "any.required": "El apellido es obligatorio"
    }),

    fecha: Joi.date().iso().required().messages({
        "date.base": "La fecha de nacimiento tiene que ser una fecha válida",
        "date.format": "La fecha debe tener el formato YYYY-MM-DD",
        "any.required": "La fecha de nacimiento es obligatoria"
    }),

    edad: Joi.number().integer().min(0).max(120).required().messages({
        "number.base": "La edad tiene que ser un número",
        "number.integer": "La edad tiene que ser un número entero",
        "number.min": "La edad no puede ser negativa",
        "number.max": "La edad no puede ser superior a 120",
        "any.required": "La edad es obligatoria"
    }),

    lugar_nacimiento: Joi.string().trim().min(2).max(100).required().messages({
        "string.base": "El lugar de nacimiento tiene que ser un texto",
        "string.min": "El lugar de nacimiento tiene que tener mínimo 2 caracteres",
        "string.max": "El lugar de nacimiento tiene que tener máximo 100 caracteres",
        "any.required": "El lugar de nacimiento es obligatorio"
    }),
})

export { idParamSchema, profileBodySchema }