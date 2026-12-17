import z from 'zod'

export const CreateSongSchema = z.object({
	title: z.string({
		error: 'Please enter a title',
	}),
	artist: z.string({
		error: 'Please enter an artist',
	}),
	albumId: z.string({
		error: 'Please enter an album',
	}),
	imageUrl: z.string({
		error: 'Please enter an image url',
	}),
	audioUrl: z.string({
		error: 'Please enter an audio url',
	}),
	duration: z.number({
		error: 'Please enter a duration',
	}),
})

export type CreateSongSchemaType = z.infer<typeof CreateSongSchema>
