import request from "supertest"
import app from "../app.js"

test("Devolver todas las canciones", async () => {
    const songs = await request(app).get("/api/songs")
    expect(songs.status).toBe(200)
})

test("Devolver una sola cancion con su ID", async () => {
    const song = await request(app).get("/api/songs/1")
    expect(song.status).toBe(200)
})

test("Rechazar devolver una cancion con un ID no numerico", async () => {
    const response = await request(app).get("/api/songs/qwe")
    expect(response.status).toBe(400)
})

test("Rechazar crear una cancion con algun campo vacio", async () => {
    const response = await request(app).post("/api/songs")
    .send({})
    expect(response.status).toBe(400)
    expect(response.body.ok).toBe(false)
})

test("Rechazar actualizar una cancion con un ID no numerico", async () => {
    const response = await request(app).put("/api/songs/qwe")
    expect(response.status).toBe(400)
})

test("Rechazar eliminar una cancion con un ID no numerico", async () => {
    const response = await request(app).delete("/api/songs/qwe")
    expect(response.status).toBe(400)
})