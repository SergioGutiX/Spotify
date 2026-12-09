import express from "express"
const router = express.Router()

import songsControllers from "../controllers/songsControllers.js"

import validate from "../middlewares/validate.js"
import { idParamSchema, songBodySchema } from "../schemas/songsSchema.js"

/**
 * @swagger
 * tags:
 *   name: Songs
 */

/**
 * @swagger
 * /api/songs:
 *   get:
 *     summary: Listado de canciones
 *     tags: [Songs]
 *     responses:
 *       200:
 *         description: Lista de canciones
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   titulo:
 *                     type: string
 *                     example: titulo
 *                   artista:
 *                     type: string
 *                     example: artista
 *                   genero:
 *                     type: string
 *                     example: genero
 *                   album:
 *                     type: string
 *                     example: album
 *                   año:
 *                     type: integer
 *                     example: 2000
 *       500:
 *         description: Error del servidor
 */
router.get("/", songsControllers.getSongs)

/**
 * @swagger
 * /api/songs/{id}:
 *   get:
 *     summary: Obtener cancion por ID
 *     tags: [Songs]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la canción
 *     responses:
 *       200:
 *         description: Canción encontrada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 titulo:
 *                   type: string
 *                   example: titulo
 *                 artista:
 *                   type: string
 *                   example: artista
 *                 genero:
 *                   type: string
 *                   example: genero
 *                 album:
 *                   type: string
 *                   example: album 
 *                 año:
 *                   type: integer
 *                   example: 2000
 *       404:
 *         description: Cancion no encontrada
 *       500:
 *         description: Error interno del servidor
 */
router.get("/:id", validate(idParamSchema, "params"), songsControllers.getOneSong)

/**
 * @swagger
 * /api/songs:
 *   post:
 *     summary: Crear una canción
 *     tags: [Songs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *                 example: titUlO
 *               artista:
 *                 type: string
 *                 example: arti5ta
 *               genero:
 *                 type: string
 *                 example: geneRo
 *               album:
 *                 type: string
 *                 example: alBum
 *               año:
 *                 type: integer
 *                 example: 1999
 *             required:
 *               - titulo
 *               - artista
 *               - genero
 *               - album
 *               - año
 *     responses:
 *       201:
 *         description: Cancion creada 
 *       400:
 *         description: Datos incorrectos
 *       500:
 *         description: Error del servidor
 */
router.post("/", validate(songBodySchema, "body"), songsControllers.createSong)

/**
 * @swagger
 * /api/songs/{id}:
 *   put:
 *     summary: Actualizar canción por ID
 *     tags: [Songs]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la canción que se quiere actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *                 example: titulo2
 *               artista:
 *                 type: string
 *                 example: artista2
 *               genero:
 *                 type: string
 *                 example: genero2
 *               album:
 *                 type: string
 *                 example: album6
 *               año:
 *                 type: integer
 *                 example: 2010
 *             required:
 *               - titulo
 *               - artista
 *               - genero
 *               - album
 *               - año
 *     responses:
 *       200:
 *         description: Cancion actualizada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 titulo:
 *                   type: string
 *                   example: titulo
 *                 artista:
 *                   type: string
 *                   example: artista
 *                 genero:
 *                   type: string
 *                   example: genero
 *                 album:
 *                   type: string
 *                   example: album
 *                 año:
 *                   type: integer
 *                   example: 2000
 *       400:
 *         description: Datos incorrectos
 *       404:
 *         description: Canción no encontrada
 *       500:
 *         description: Error del servidor
 */
router.put("/:id", validate(idParamSchema, "params"), validate(songBodySchema, "body"), songsControllers.updateSong)

/**
 * @swagger
 * /api/songs/{id}:
 *   delete:
 *     summary: Eliminar canción por ID
 *     tags: [Songs]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la cancion que se quiere eliminar
 *     responses:
 *       200:
 *         description: Canción eliminada 
 *       404:
 *         description: Canción no encontrada
 *       500:
 *         description: Error del servidor
 */
router.delete("/:id", validate(idParamSchema, "params"), songsControllers.deleteSong)

export default router