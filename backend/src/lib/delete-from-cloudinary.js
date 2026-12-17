import cloudinary from "./cloudinary.js"

export const deleteFromCloudinary = async (song) => {
	try {
		const uploadedSongAudio = await cloudinary.uploader.destroy(song.audioPublicId, {
			resource_type: "video",
		})
		const uploadedSongImage = await cloudinary.uploader.destroy(song.imagePublicId, {
			resource_type: "image",
		})

		if (uploadedSongAudio.result !== "ok" || uploadedSongImage.result !== "ok") {
			throw new Error("Cloudinary delete media error")
		}
	} catch (error) {
		console.error(error)
		throw new Error("Cloudinary delete song error")
	}
}
