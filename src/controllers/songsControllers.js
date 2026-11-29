import songsServices from "../services/songsServices.js"

const getSongs = (req, res) => {
    const songs = songsServices.getSongs()
    return res.status(200).json(songs)
}

const getOneSong = (req, res) => {
    const id = Number(req.params.id)
    const song = songsServices.getOneSong(id)

    if (song) {
        return res.status(200).json({ song })
    } else {
        return res.status(404).json("Cancion no encontrada")
    }
}

const createSong = (req, res) => {
    const song = req.body
    const newSong = songsServices.createSong(song)
    return res.status(201).json({ newSong })
}

const updateSong = (req, res) => {
    const id = Number(req.params.id)
    const song = req.body

    const updatedSong = songsServices.updateSong(id, song)

    if (updatedSong) {
        return res.status(200).json({ updatedSong })
    } else {
        return res.status(404).json("Cancion no actualizada")
    }
}

const deleteSong = (req, res) => {
    const id = Number(req.params.id)
    const deleted = songsServices.deleteSong(id)

    if (deleted) {
        return res.status(200).json("Cancion eliminada")
    } else {
        return res.status(404).json("Cancion no eliminada")
    }
}
export default {
    getSongs,
    getOneSong,
    createSong,
    updateSong,
    deleteSong
}