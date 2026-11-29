import express from "express"
const router = express.Router()

import usersControllers from "../controllers/usersControllers.js"

router
    .get("/", usersControllers.getUsers)
    .get("/:id", usersControllers.getOneUser)
    .post("/", usersControllers.createUser)
    .put("/:id", usersControllers.updateUser)
    .delete("/:id", usersControllers.deleteUser)

export default router