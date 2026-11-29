import songsJson from "../data/songs.json" with { type: "json" }
import saveToJSON from "../data/data.js"

const getSongs = () => songsJson

const getOneSong = (id) => {
    const oneSong = songsJson.find((song) => song.id === id)
    return oneSong
}

const createSong = (newSong) => {
    const song = {
        id: Math.max(...songsJson.map((s) => Number(s.id)), 0) + 1,
        ...newSong
    }
    songsJson.push(song)
    saveToJSON("songs", songsJson)
    return song
}

const updateSong = (id, body) => {
    const index = songsJson.findIndex((song) => song.id === id)

    if (index === -1) return false

    songsJson[index] = {
        ...songsJson[index],
        ...body
    }
    saveToJSON("songs", songsJson)
    return songsJson[index]
}

const deleteSong = (id) => {
    const index = songsJson.findIndex((song) => song.id === id)

    if (index === -1) return false

    songsJson.splice(index, 1)
    saveToJSON("songs", songsJson)
    return true
}

export default {
    getSongs,
    getOneSong,
    createSong,
    updateSong,
    deleteSong
}