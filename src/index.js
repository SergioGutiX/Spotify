import app from "./app.js"
import swaggerUI from "swagger-ui-express"
import specs from "./swagger/swagger.js"

const PORT = process.env.PORT || 3000

app.use("/docs", swaggerUI.serve, swaggerUI.setup(specs))

app.listen(PORT, () => {
    console.log(`Api funcionando en el puerto ${PORT} 🚀`)
})