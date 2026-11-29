import express from "express"
const router = express.Router()

import profilesControllers from "../controllers/profilesControllers.js"

import validate from "../middlewares/validate.js"
import { idParamSchema, profileBodySchema } from "../schemas/profilesSchema.js"

router
    .get("/", profilesControllers.getProfiles)
    .get("/:id", validate(idParamSchema,"params"), profilesControllers.getOneProfile)
    .post("/", validate(profileBodySchema,"body"), profilesControllers.createProfile)
    .put("/:id", validate(idParamSchema,"params"), validate(profileBodySchema,"body"), profilesControllers.updateProfile)
    .delete("/:id", validate(idParamSchema,"params"), profilesControllers.deleteProfile)

export default router