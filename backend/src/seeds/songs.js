import { config } from "dotenv"
import mongoose from "mongoose"
import { Song } from "../models/song.model.js"

config()

const songs = [
	{
		title: "Stay With Me",
		artist: "Sarah Mitchell",
		imageUrl: "/cover-images/1.jpg",
		imagePublicId: "Home/ImageForReactSpoty/1.jpg",
		audioUrl: "/songs/1.mp3",
		audioPublicId: "Home/SongsForReactSpoty/1.mp3",
		duration: 46, // 0:46
	},
	{
		title: "Midnight Drive",
		artist: "The Wanderers",
		imageUrl: "/cover-images/2.jpg",
		imagePublicId: "Home/ImageForReactSpoty/2.jpg",
		audioUrl: "/songs/2.mp3",
		audioPublicId: "Home/SongsForReactSpoty/2.mp3",
		duration: 41, // 0:41
	},
	{
		title: "Lost in Tokyo",
		artist: "Electric Dreams",
		imageUrl: "/cover-images/3.jpg",
		imagePublicId: "Home/ImageForReactSpoty/3.jpg",
		audioUrl: "/songs/3.mp3",
		audioPublicId: "Home/SongsForReactSpoty/3.mp3",
		duration: 24, // 0:24
	},
	{
		title: "Summer Daze",
		artist: "Coastal Kids",
		imageUrl: "/cover-images/4.jpg",
		imagePublicId: "Home/ImageForReactSpoty/4.jpg",
		audioUrl: "/songs/4.mp3",
		audioPublicId: "Home/SongsForReactSpoty/4.mp3",
		duration: 24, // 0:24
	},
	{
		title: "Neon Lights",
		artist: "Night Runners",
		imageUrl: "/cover-images/5.jpg",
		imagePublicId: "Home/ImageForReactSpoty/5.jpg",
		audioUrl: "/songs/5.mp3",
		audioPublicId: "Home/SongsForReactSpoty/5.mp3",
		duration: 36, // 0:36
	},
	{
		title: "Mountain High",
		artist: "The Wild Ones",
		imageUrl: "/cover-images/6.jpg",
		imagePublicId: "Home/ImageForReactSpoty/6.jpg",
		audioUrl: "/songs/6.mp3",
		audioPublicId: "Home/SongsForReactSpoty/6.mp3",
		duration: 40, // 0:40
	},
	{
		title: "City Rain",
		artist: "Urban Echo",
		imageUrl: "/cover-images/7.jpg",
		imagePublicId: "Home/ImageForReactSpoty/7.jpg",
		audioUrl: "/songs/7.mp3",
		audioPublicId: "Home/SongsForReactSpoty/7.mp3",
		duration: 39, // 0:39
	},
	{
		title: "Desert Wind",
		artist: "Sahara Sons",
		imageUrl: "/cover-images/8.jpg",
		imagePublicId: "Home/ImageForReactSpoty/8.jpg",
		audioUrl: "/songs/8.mp3",
		audioPublicId: "Home/SongsForReactSpoty/8.mp3",
		duration: 28, // 0:28
	},
	{
		title: "Ocean Waves",
		artist: "Coastal Drift",
		imageUrl: "/cover-images/9.jpg",
		imagePublicId: "Home/ImageForReactSpoty/9.jpg",
		audioUrl: "/songs/9.mp3",
		audioPublicId: "Home/SongsForReactSpoty/9.mp3",
		duration: 28, // 0:28
	},
	{
		title: "Starlight",
		artist: "Luna Bay",
		imageUrl: "/cover-images/10.jpg",
		imagePublicId: "Home/ImageForReactSpoty/10.jpg",
		audioUrl: "/songs/10.mp3",
		audioPublicId: "Home/SongsForReactSpoty/10.mp3",
		duration: 30, // 0:30
	},
	{
		title: "Winter Dreams",
		artist: "Arctic Pulse",
		imageUrl: "/cover-images/11.jpg",
		imagePublicId: "Home/ImageForReactSpoty/11.jpg",
		audioUrl: "/songs/11.mp3",
		audioPublicId: "Home/SongsForReactSpoty/11.mp3",
		duration: 29, // 0:29
	},
	{
		title: "Purple Sunset",
		artist: "Dream Valley",
		imageUrl: "/cover-images/12.jpg",
		imagePublicId: "Home/ImageForReactSpoty/12.jpg",
		audioUrl: "/songs/12.mp3",
		audioPublicId: "Home/SongsForReactSpoty/12.mp3",
		duration: 17, // 0:17
	},
	{
		title: "Neon Dreams",
		artist: "Cyber Pulse",
		imageUrl: "/cover-images/13.jpg",
		imagePublicId: "Home/ImageForReactSpoty/13.jpg",
		audioUrl: "/songs/13.mp3",
		audioPublicId: "Home/SongsForReactSpoty/13.mp3",
		duration: 39, // 0:39
	},
	{
		title: "Moonlight Dance",
		artist: "Silver Shadows",
		imageUrl: "/cover-images/14.jpg",
		imagePublicId: "Home/ImageForReactSpoty/14.jpg",
		audioUrl: "/songs/14.mp3",
		audioPublicId: "Home/SongsForReactSpoty/14.mp3",
		duration: 27, // 0:27
	},
	{
		title: "Urban Jungle",
		artist: "City Lights",
		imageUrl: "/cover-images/15.jpg",
		imagePublicId: "Home/ImageForReactSpoty/15.jpg",
		audioUrl: "/songs/15.mp3",
		audioPublicId: "Home/SongsForReactSpoty/15.mp3",
		duration: 36, // 0:36
	},
	{
		title: "Crystal Rain",
		artist: "Echo Valley",
		imageUrl: "/cover-images/16.jpg",
		imagePublicId: "Home/ImageForReactSpoty/16.jpg",
		audioUrl: "/songs/16.mp3",
		audioPublicId: "Home/SongsForReactSpoty/16.mp3",
		duration: 39, // 0:39
	},
	{
		title: "Neon Tokyo",
		artist: "Future Pulse",
		imageUrl: "/cover-images/17.jpg",
		imagePublicId: "Home/ImageForReactSpoty/17.jpg",
		audioUrl: "/songs/17.mp3",
		audioPublicId: "Home/SongsForReactSpoty/17.mp3",
		duration: 39, // 0:39
	},
	{
		title: "Midnight Blues",
		artist: "Jazz Cats",
		imageUrl: "/cover-images/18.jpg",
		imagePublicId: "Home/ImageForReactSpoty/18.jpg",
		audioUrl: "/songs/18.mp3",
		audioPublicId: "Home/SongsForReactSpoty/18.mp3",
		duration: 29, // 0:29
	},
	{
		title: "Листья Пуэра",
		artist: "Баста",
		imageUrl: "https://res.cloudinary.com/drdolbfgv/image/upload/v1792893283/basta.jpg",
		imagePublicId: "basta",
		audioUrl: "https://res.cloudinary.com/drdolbfgv/video/upload/v1792893291/basta-sound.mp3",
		audioPublicId: "basta-sound",
		duration: 240,
	},
]

const seedSongs = async () => {
	try {
		if (!process.env.MONGOOSE_URI) {
			throw new Error("MONGOOSE_URI is not defined in .env")
		}

		await mongoose.connect(process.env.MONGOOSE_URI)

		// Clear existing songs
		await Song.deleteMany({})

		// Insert new songs
		await Song.insertMany(songs)

		console.log("Songs seeded successfully!")
	} catch (error) {
		console.error("Error seeding songs:", error)
		process.exitCode = 1
	} finally {
		await mongoose.disconnect()
	}
}

seedSongs()
