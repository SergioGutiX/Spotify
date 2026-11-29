import usersJson from "../data/users.json" with { type: "json" }
import saveToJSON from "../data/data.js"

const getUsers = () => usersJson

const getOneUser = (id) => {
    const oneUser = usersJson.find((user) => user.id === id)
    return oneUser
}

const createUser = (newUser) => {
    const user = {
        id: Math.max(...usersJson.map((u) => Number(u.id)), 0) + 1,
        ...newUser
    }
    usersJson.push(user)
    saveToJSON("users", usersJson)
    return user
}

const updateUser = (id, body) => {
    const index = usersJson.findIndex((user) => user.id === id)

    if (index === -1) return false

    usersJson[index] = {
        ...usersJson[index],
        ...body
    }
    saveToJSON("users", usersJson)
    return usersJson[index]
}

const deleteUser = (id) => {
    const index = usersJson.findIndex((user) => user.id === id)

    if (index === -1) return false

    usersJson.splice(index, 1)
    saveToJSON("users", usersJson)
    return true
}

export default {
    getUsers,
    getOneUser,
    createUser,
    updateUser,
    deleteUser
}