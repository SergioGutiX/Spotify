import profilesJson from "../data/profiles.json" with { type: "json" }
import saveToJSON from "../data/data.js"

const getProfiles = () => profilesJson

const getOneProfile = (id) => {
    const oneProfile = profilesJson.find((profile) => profile.id === id)
    return oneProfile
}

const createProfile = (newProfile) => {
    const profile = {
        id: Math.max(...profilesJson.map((p) => Number(p.id)), 0) + 1,
        ...newProfile
    }
    profilesJson.push(profile)
    saveToJSON("profiles", profilesJson)
    return profile
}

const updateProfile = (id, body) => {
    const index = profilesJson.findIndex((profile) => profile.id === id)

    if (index === -1) return false

    profilesJson[index] = {
        ...profilesJson[index],
        ...body
    }
    saveToJSON("profiles", profilesJson)
    return getOneProfile(id)
}

const deleteProfile = (id) => {
    const index = profilesJson.findIndex((profile) => profile.id === id)

    if (index === -1) return false

    profilesJson.splice(index, 1)
    saveToJSON("profiles", profilesJson)
    return true
}

export default {
    getProfiles,
    getOneProfile,
    createProfile,
    updateProfile,
    deleteProfile
}