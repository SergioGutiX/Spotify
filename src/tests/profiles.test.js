import request from "supertest"
import app from "../app.js"

test("Devolver todos los perfiles", async () => {
    const profiles = await request(app).get("/api/profiles")
    expect(profiles.status).toBe(200)
})

test("Devolver un solo perfil por su ID", async () => {
    const profile = await request(app).get("/api/profiles/1")
    expect(profile.status).toBe(200)
})

test("Rechazar devolver un perfil con un ID no numerico", async () => {
    const response = await request(app).get("/api/profiles/qwe")
    expect(response.status).toBe(400)
})

test("Rechazar crear un perfil con algun campo vacio", async () => {
    const response = await request(app).post("/api/profiles")
    .send({})
    expect(response.status).toBe(400)
    expect(response.body.ok).toBe(false)
})

test("Rechazar actualizar un perfil con un ID no numerico", async () => {
    const response = await request(app).put("/api/profiles/qwe")
    expect(response.status).toBe(400)
})

test("Rechazar eliminar un perfil con un ID no numerico", async () => {
    const response = await request(app).delete("/api/profiles/qwe")
    expect(response.status).toBe(400)
})
