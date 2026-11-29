import express from "express"
const router = express.Router()

import songsRoutes from "./songsRoutes.js"
import usersRoutes from "./usersRoutes.js"
import profilesRoutes from "./profilesRoutes.js"

router.use("/songs", songsRoutes)
router.use("/users", usersRoutes)
router.use("/profiles", profilesRoutes)

export default router