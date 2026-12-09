import request from "supertest"
import app from "../app.js"

test("Devolver todos los usuarios", async () => {
    const users = await request(app).get("/api/users")
    expect(users.status).toBe(200)
})

test("Devolver un solo usuario con su ID", async () => {
    const user = await request(app).get("/api/users/1")
    expect(user.status).toBe(200)
})

test("Rechazar devolver un usuario con un ID no numerico", async () => {
    const response = await request(app).get("/api/users/qwe")
    expect(response.status).toBe(400)
})

test("Rechazar crear un usuario con algun campo vacio", async () => {
    const response = await request(app).post("/api/users")
    .send({})
    expect(response.status).toBe(400)
    expect(response.body.ok).toBe(false)
})

test("Rechazar actualizar un usuario con un ID no numerico", async () => {
    const response = await request(app).put("/api/users/qwe")
    expect(response.status).toBe(400)
})

test("Rechazar eliminar un usuario con un ID no numerico", async () => {
    const response = await request(app).delete("/api/users/qwe")
    expect(response.status).toBe(400)
})