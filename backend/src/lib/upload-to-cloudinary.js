import cloudinary from "./cloudinary.js"

export const uploadToCloudinary = async (file, folder) => {
	try {
		const result = await cloudinary.uploader.upload(file.tempFilePath, {
			resource_type: "auto",
			folder,
		})

		return {
			url: result.secure_url,
			public_id: result.public_id,
		}
	} catch (error) {
		console.log("Error in uploadToCloudinary", error)
		throw new Error("Cloudinary upload failed")
	}
}
