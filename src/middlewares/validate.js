const validate = (schema, property) => (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
        abortEarly: false,
        stripUnknown: true,
    })

    if (error) {
        const errors = error.details.map((d) => d.message)
        return res.status(400).json({ ok: false, message: errors[0], errors })
    }

    req[property] = value
    next()
}

export default validate