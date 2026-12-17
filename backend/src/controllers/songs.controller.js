import { Song } from "../models/song.model.js"
import "dotenv/config"
export const getAllSongs = async (req, res) => {
	try {
		const { query } = req.body

		if (query) {
			const songs = await Song.find({
				$or: [
					{
						title: { $regex: query, $options: "i" },
					},
					{
						artist: { $regex: query, $options: "i" },
					},
				],
			})

			return res.status(200).json(songs)
		}

		const songs = await Song.find().sort({ createdAt: -1 })

		if (!songs) {
			return res.status(404).json({ message: "No songs found" })
		}

		res.status(200).json(songs)
	} catch (error) {
		console.error("Error fetching songs:", error)
		res.status(500).json({ message: "Server error while fetching songs" })
	}
}

export const getMadeForYouSongs = async (req, res) => {
	try {
		const songs = await Song.aggregate([
			{
				$sample: { size: 4 },
			},
			{
				$project: {
					_id: 1,
					title: 1,
					artist: 1,
					imageUrl: 1,
					audioUrl: 1,
					duration: 1,
				},
			},
		])

		res.status(200).json(songs)
	} catch (error) {
		console.error("Error fetching made-for-you songs:", error)
		res.status(500).json({ message: "Server error while fetching made-for-you songs" })
	}
}

export const getTrendingSongs = async (req, res) => {
	try {
		const songs = await Song.aggregate([
			{
				$sample: { size: 4 },
			},
			{
				$project: {
					_id: 1,
					title: 1,
					artist: 1,
					imageUrl: 1,
					audioUrl: 1,
					duration: 1,
				},
			},
		])

		res.status(200).json(songs)
	} catch (error) {
		console.error("Error fetching trending songs:", error)
		res.status(500).json({ message: "Server error while fetching trending songs" })
	}
}

export const getTextForSongsFromAI = async (req, res) => {
	try {
		const { artist, title } = req.params.songId
		const url = `https://api.lyrics.ovh/v1/${artist}/${title}`

		const response = await fetch(url)
		const data = await response.json()
		res.status(200).json(data)
	} catch (error) {
		console.log("Error getting text for song", error)
		res.status(500).json({ message: "Server error while getting text" })
	}
}
