import express from "express"
const router = express.Router()

import profilesControllers from "../controllers/profilesControllers.js"

import validate from "../middlewares/validate.js"
import { idParamSchema, profileBodySchema } from "../schemas/profilesSchema.js"

/**
 * @swagger
 * tags:
 *   name: Profiles
 */

/**
 * @swagger
 * /api/profiles:
 *   get:
 *     summary: Listado de perfiles
 *     tags: [Profiles]
 *     responses:
 *       200:
 *         description: Lista de perfiles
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
 *                   nombre:
 *                     type: string
 *                     example: nombre
 *                   apellido:
 *                     type: string
 *                     example: apellido
 *                   fecha:
 *                     type: string
 *                     format: date
 *                     example: "2000-01-01"
 *                   edad:
 *                     type: integer
 *                     example: 10
 *                   lugar_nacimiento:
 *                     type: string
 *                     example: lugar_nacimiento
 *       500:
 *         description: Error interno del servidor
 */
router.get("/", profilesControllers.getProfiles)

/**
 * @swagger
 * /api/profiles/{id}:
 *   get:
 *     summary: Obtener un perfil por ID
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del perfil
 *     responses:
 *       200:
 *         description: Perfil encontrado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                  id:
 *                    type: integer
 *                    example: 1
 *                  nombre:
 *                    type: string
 *                    example: nombre
 *                  apellido:
 *                    type: string
 *                    example: apellido
 *                  fecha:
 *                    type: string
 *                    format: date
 *                    example: "2000-01-01"
 *                  edad:
 *                    type: integer
 *                    example: 10
 *                  lugar_nacimiento:
 *                    type: string
 *                    example: lugar_nacimiento
 *       404:
 *         description: Perfil no encontrado
 *       500:
 *         description: Error interno del servidor
 */
router.get("/:id", validate(idParamSchema, "params"), profilesControllers.getOneProfile)

/**
 * @swagger
 * /api/profiles:
 *   post:
 *     summary: Crear un perfil
 *     tags: [Profiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: nombre3
 *               apellido:
 *                 type: string
 *                 example: apeLLido
 *               fecha:
 *                 type: string
 *                 format: date
 *                 example: "2000-01-01"
 *               edad:
 *                 type: integer
 *                 example: 20
 *               lugar_nacimiento:
 *                 type: string
 *                 example: Madrid
 *             required:
 *               - nombre
 *               - apellido
 *               - fecha
 *               - edad
 *               - lugar_nacimiento
 *     responses:
 *       201:
 *         description: Perfil creado
 *       400:
 *         description: Datos incorrectos
 *       500:
 *         description: Error interno del servidor
 */
router.post("/", validate(profileBodySchema, "body"), profilesControllers.createProfile)

/**
 * @swagger
 * /api/profiles/{id}:
 *   put:
 *     summary: Actualizar perfil por ID
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del perfil que se quiere actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: nombre2
 *               apellido:
 *                 type: string
 *                 example: apellido3
 *               fecha:
 *                 type: string
 *                 format: date
 *                 example: "2000-01-01"
 *               edad:
 *                 type: integer
 *                 example: 27
 *               lugar_nacimiento:
 *                 type: string
 *                 example: Valdepeñas
 *             required:
 *               - nombre
 *               - apellido
 *               - fecha
 *               - edad
 *               - lugar_nacimiento
 *     responses:
 *       200:
 *         description: Perfil actualizado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 nombre:
 *                   type: string
 *                   example: nombre
 *                 apellido:
 *                   type: string
 *                   example: apellido
 *                 fecha:
 *                   type: string
 *                   format: date
 *                   example: "2000-01-01"
 *                 edad:
 *                   type: integer
 *                   example: 26
 *                 lugar_nacimiento:
 *                   type: string
 *                   example: lugar_nacimiento
 *       400:
 *         description: Datos incorrectos
 *       404:
 *         description: Perfil no encontrado
 *       500:
 *         description: Error interno del servidor
 */
router.put("/:id", validate(idParamSchema, "params"), validate(profileBodySchema, "body"), profilesControllers.updateProfile)

/**
 * @swagger
 * /api/profiles/{id}:
 *   delete:
 *     summary: Eliminar perfil por ID
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del perfil que se quiere eliminar
 *     responses:
 *       200:
 *         description: Perfil eliminado correctamente
 *       404:
 *         description: Perfil no encontrado
 *       500:
 *         description: Error del servidor
 */
router.delete("/:id", validate(idParamSchema, "params"), profilesControllers.deleteProfile)

export default router