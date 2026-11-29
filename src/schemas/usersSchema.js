import Joi from "joi"

const idParamSchema = Joi.object({
    id: Joi.number().integer().positive().required().messages({
        "number.base": "El id del usuario debe ser un número",
        "number.integer": "El id del usuario debe ser un número entero",
        "number.positive": "El id del usuario debe ser un número positivo",
        "any.required": "El id del usuario es obligatorio"
    }),
})

const userBodySchema = Joi.object({
    usuario: Joi.string().trim().min(3).max(30).required().messages({
        "string.base": "El usuario tiene que ser un texto",
        "string.min": "El usuario tiene que tener mínimo 3 caracteres",
        "string.max": "El usuario tiene que tener máximo 30 caracteres",
        "any.required": "El usuario es obligatorio"
    }),

    contraseña: Joi.string().min(8).max(50).required().messages({
        "string.base": "La contraseña tiene que ser un texto",
        "string.min": "La contraseña tiene que tener mínimo 8 caracteres",
        "string.max": "La contraseña tiene que tener máximo 50 caracteres",
        "any.required": "La contraseña es obligatoria"
    }),

    admin: Joi.boolean().required().messages({
        "boolean.base": "El campo admin tiene que ser true o false",
        "any.required": "El campo admin es obligatorio"
    }),
})

export { idParamSchema, userBodySchema }