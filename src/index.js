import express from "express"
const app = express()
import "dotenv/config"
import routes from "./routes/index.js"

const PORT = process.env.PORT || 3000

app.use(express.json())

app.use("/", routes)

app.listen(PORT, () => {
    console.log(`Api funcionando en el puerto ${PORT} 🚀`)
})