import express from "express"
const router = express.Router()

import usersControllers from "../controllers/usersControllers.js"

import validate from "../middlewares/validate.js"
import { idParamSchema, userBodySchema } from "../schemas/usersSchema.js"

/**
 * @swagger
 * tags:
 *   name: Users
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Listado de usuarios
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Lista de usuarios 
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
 *                   usuario:
 *                     type: string
 *                     example: usuario
 *                   contraseña:
 *                     type: string
 *                     example: contraseña
 *                   admin:
 *                     type: boolean
 *                     example: false
 *       500:
 *         description: Error del servidor
 */
router.get("/", usersControllers.getUsers)

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Obtener usuario por ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 usuario:
 *                   type: string
 *                   example: usuario
 *                 contraseña:
 *                   type: string
 *                   example: contraseña
 *                 admin:
 *                   type: boolean
 *                   example: false
 *       404:
 *         description: Usuario no encontrado
 *       500:
 *         description: Error del servidor
 */
router.get("/:id", validate(idParamSchema, "params"), usersControllers.getOneUser)

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Crear un usuario
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       description: Datos del usuario a crear
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               usuario:
 *                 type: string
 *                 example: u5uario
 *               contraseña:
 *                 type: string
 *                 example: contra5eña
 *               admin:
 *                 type: boolean
 *                 example: false
 *             required:
 *               - usuario
 *               - contraseña
 *               - admin
 *     responses:
 *       201:
 *         description: Usuario creado
 *       400:
 *         description: Datos incorrectos
 *       500:
 *         description: Error del servidor
 */
router.post("/", validate(userBodySchema, "body"), usersControllers.createUser)

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Actualizar usuario por ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del usuario que se quiere actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               usuario:
 *                 type: string
 *                 example: usuario2
 *               contraseña:
 *                 type: string
 *                 example: contraseña2
 *               admin:
 *                 type: boolean
 *                 example: false
 *             required:
 *               - usuario
 *               - contraseña
 *               - admin
 *     responses:
 *       200:
 *         description: Usuario actualizado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 usuario:
 *                    type: string
 *                    example: usuario
 *                 contraseña:
 *                    type: string
 *                    example: contraseña
 *                 admin:
 *                    type: boolean
 *                    example: false
 *       400:
 *         description: Datos incorrectos
 *       404:
 *         description: Usuario no encontrado
 *       500:
 *         description: Error del servidor
 */
router.put("/:id", validate(idParamSchema, "params"), validate(userBodySchema, "body"), usersControllers.updateUser)

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Eliminar usuario por ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del usuario que se quiere eliminar
 *     responses:
 *       200:
 *         description: Usuario eliminado
 *       404:
 *         description: Usuario no encontrado
 *       500:
 *         description: Error del servidor
 */
router.delete("/:id", validate(idParamSchema, "params"), usersControllers.deleteUser)

export default router