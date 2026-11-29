import request from "supertest"
import app from "../app.js"

test("Devolver todos los perfiles", async () => {
    const profiles = await request(app).get("/profiles")
    expect(profiles.status).toBe(200)
})

test("Devolver un solo perfil por su ID", async () => {
    const profile = await request(app).get("/profiles/1")
    expect(profile.status).toBe(200)
})

test("Rechazar devolver un perfil con un ID no numerico", async () => {
    const response = await request(app).get("/profiles/qwe")
    expect(response.status).toBe(400)
})

test("Rechazar crear un perfil con algun campo vacio", async () => {
    const response = await request(app).post("/profiles")
    .send({})
    expect(response.status).toBe(400)
    expect(response.body.ok).toBe(false)
})

test("Rechazar actualizar un perfil con un ID no numerico", async () => {
    const response = await request(app).put("/profiles/qwe")
    expect(response.status).toBe(400)
})

test("Rechazar eliminar un perfil con un ID no numerico", async () => {
    const response = await request(app).delete("/profiles/qwe")
    expect(response.status).toBe(400)
})
