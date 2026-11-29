import usersServices from "../services/usersServices.js"

const getUsers = (req, res) => {
    const users = usersServices.getUsers()
    return res.status(200).json(users)
}

const getOneUser = (req, res) => {
    const id = Number(req.params.id)
    const user = usersServices.getOneUser(id)

    if (user) {
        return res.status(200).json({ user })
    } else {
        return res.status(404).json("Usuario no encotrado")
    }
}

const createUser = (req, res) => {
    const user = req.body
    const newUser = usersServices.createUser(user)
    return res.status(201).json({ newUser })
}

const updateUser = (req, res) => {
    const id = Number(req.params.id)
    const user = req.body

    const updatedUser = usersServices.updateUser(id, user)

    if (updatedUser) {
        return res.status(200).json({ updatedUser })
    }

    return res.status(404).json("Usuario no actualizado")
}

const deleteUser = (req, res) => {
    const id = Number(req.params.id)
    const deleted = usersServices.deleteUser(id)

    if (deleted) {
        return res.status(200).json("Usuario eliminado")
    } else {
        return res.status(404).json("Usuario no eliminado")
    }
}
export default {
    getUsers,
    getOneUser,
    createUser,
    updateUser,
    deleteUser
}