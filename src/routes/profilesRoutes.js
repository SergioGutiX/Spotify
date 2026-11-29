import express from "express"
const router = express.Router()

import profilesControllers from "../controllers/profilesControllers.js"

router
    .get("/", profilesControllers.getProfiles)
    .get("/:id", profilesControllers.getOneProfile)
    .post("/", profilesControllers.createProfile)
    .put("/:id", profilesControllers.updateProfile)
    .delete("/:id", profilesControllers.deleteProfile)

export default router