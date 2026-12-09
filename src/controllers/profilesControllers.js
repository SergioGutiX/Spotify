import profilesServices from "../services/profilesServices.js"

const getProfiles = (req, res) => {
    const profiles = profilesServices.getProfiles()
    return res.status(200).json(profiles)
}

const getOneProfile = (req, res) => {
    const id = Number(req.params.id)
    const profile = profilesServices.getOneProfile(id)

    if (profile) {
        return res.status(200).json({ profile })
    } else {
        return res.status(404).json("Perfil no encotrado")
    }
}

const createProfile = (req, res) => {
    const profile = req.body
    const newProfile = profilesServices.createProfile(profile)
    const profileResponse = {
        ...newProfile,
        fecha: new Date(newProfile.fecha).toISOString().substring(0, 10)
    }
    return res.status(201).json(profileResponse)
}

const updateProfile = (req, res) => {
    const id = Number(req.params.id)
    const profile = req.body

    const updatedProfile = profilesServices.updateProfile(id, profile)

    if (updatedProfile) {
        return res.status(200).json({ updatedProfile })
    }

    return res.status(404).json("Perfil no actualizado")
}

const deleteProfile = (req, res) => {
    const id = Number(req.params.id)
    const deleted = profilesServices.deleteProfile(id)

    if (deleted) {
        return res.status(200).json("Perfil eliminado")
    } else {
        return res.status(404).json("Perfil no eliminado")
    }
}

export default {
    getProfiles,
    getOneProfile,
    createProfile,
    updateProfile,
    deleteProfile
}