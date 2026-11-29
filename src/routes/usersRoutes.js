import express from "express"
const router = express.Router()

import usersControllers from "../controllers/usersControllers.js"

import validate from "../middlewares/validate.js"
import { idParamSchema, userBodySchema } from "../schemas/usersSchema.js"

router
    .get("/", usersControllers.getUsers)
    .get("/:id", validate(idParamSchema, "params"), usersControllers.getOneUser)
    .post("/", validate(userBodySchema, "body"), usersControllers.createUser)
    .put("/:id", validate(idParamSchema, "params"), validate(userBodySchema, "body"), usersControllers.updateUser)
    .delete("/:id", validate(idParamSchema, "params"), usersControllers.deleteUser)

export default router