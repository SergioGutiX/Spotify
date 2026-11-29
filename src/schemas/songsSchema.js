import Joi from "joi"

const idParamSchema = Joi.object({
    id: Joi.number().integer().positive().required().messages({
        "number.base": "El id del usuario debe ser un número",
        "number.integer": "El id del usuario debe ser un número entero",
        "number.positive": "El id del usuario debe ser un número positivo",
        "any.required": "El id del usuario es obligatorio"
    }),
})

const songBodySchema = Joi.object({
    titulo: Joi.string().trim().min(1).max(50).required().messages({
        "string.base": "El titulo tiene que ser un texto",
        "string.min": "El titulo tiene que tener minimo 1 caracter",
        "string.max": "El titulo tiene que tener maximo 50 caracteres",
        "any.required": "El titulo es obligatorio"
    }),

    artista: Joi.string().trim().min(1).max(50).required().messages({
        "string.base": "El artista tiene que ser un texto",
        "string.min": "El artista tiene que tener minimo 1 caracter",
        "string.max": "El artista tiene que tener maximo 50 caracteres",
        "any.required": "El artista es obligatorio"
    }),

    genero: Joi.string().trim().min(2).max(30).required().messages({
        "string.base": "El genero tiene que ser un texto",
        "string.min": "El genero tiene que tener minimo 2 caracteres",
        "string.max": "El genero tiene que tener maximo 30 caracteres",
        "any.required": "El genero es obligatorio"
    }),

    album: Joi.string().trim().min(1).max(50).required().messages({
        "string.base": "El album tiene que ser un texto",
        "string.min": "El album tiene que tener minimo 1 caracter",
        "string.max": "El album tiene que tener maximo 50 caracteres",
        "any.required": "El album es obligatorio"
    }),

    año: Joi.number().integer().min(1900).max(2026).required().messages({
        "number.base": "El año tiene que ser un número",
        "number.integer": "El año tiene que ser un número entero",
        "number.min": "El año mínimo permitido es 1900",
        "number.max": "El año no puede ser superior a 2026",
        "any.required": "El año es obligatorio"
    }),
})

export { idParamSchema, songBodySchema }