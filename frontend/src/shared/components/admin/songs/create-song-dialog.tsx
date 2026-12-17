import { zodResolver } from '@hookform/resolvers/zod'
import { DialogTitle } from '@radix-ui/react-dialog'
import axios from 'axios'
import { Plus, Upload } from 'lucide-react'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Button } from '../../ui/button'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTrigger,
} from '../../ui/dialog'
import { Label } from '../../ui/label'
import { CreateSongForm } from './create-song-form'

import { cn } from '@/shared/lib/utils'
import { CreateSongSchema, type CreateSongSchemaType } from '@/shared/schemas/create-song.schema'
import {
	useCreateSong,
	useGetAllSongs,
	useIsLoadingCreateSong,
} from '@/shared/store/use-admin-store'

export const CreateSongDialog = () => {
	const [songDialogOpen, setSongDialogOpen] = React.useState(false)

	const [files, setFiles] = React.useState<{ audio: File | null; image: File | null }>({
		audio: null,
		image: null,
	})

	const getAllSongs = useGetAllSongs()
	const createSong = useCreateSong()
	const isLoadingCreateSong = useIsLoadingCreateSong()

	const audioInputRef = React.useRef<HTMLInputElement>(null)
	const imageInputRef = React.useRef<HTMLInputElement>(null)

	/* const { albums } = useMusicStore()  */

	const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]

		if (!file) return

		setFiles((prev) => ({ ...prev, audio: file }))

		const audio = new Audio(URL.createObjectURL(file))

		audio.addEventListener(
			'loadedmetadata',
			() => {
				form.setValue('duration', Math.round(audio.duration), { shouldValidate: true })

				URL.revokeObjectURL(audio.src)
			},
			{ once: true }
		)
	}

	const form = useForm<CreateSongSchemaType>({
		resolver: zodResolver(CreateSongSchema),
		defaultValues: {
			title: '',
			artist: '',
			albumId: '',
			imageUrl: '',
			audioUrl: '',
			duration: 0,
		},
	})

	const handleCreateSong = (data: CreateSongSchemaType, audioFIle: File, imageFile: File) => {
		const formData = new FormData()

		formData.append('title', data.title)
		formData.append('artist', data.artist)
		formData.append('albumId', data.albumId ?? '')
		formData.append('duration', String(data.duration))
		formData.append('audioFile', audioFIle)
		formData.append('imageFile', imageFile)

		return createSong(formData)
	}

	const onSubmit = async (data: CreateSongSchemaType) => {
		if (!files.audio || !files.image) return

		try {
			const { song, message } = await handleCreateSong(data, files.audio, files.image)

			toast.success(message)
			setSongDialogOpen(false)
			form.reset()
			setFiles({ audio: null, image: null })
		} catch (error) {
			console.error(error)

			if (axios.isAxiosError(error)) {
				toast.error(error.response?.data?.message ?? 'Failed to create song')
			} else {
				toast.error('An unexpected error occurred')
			}
		} finally {
			getAllSongs()
		}
	}

	return (
		<Dialog open={songDialogOpen} onOpenChange={setSongDialogOpen}>
			<DialogTrigger asChild>
				<Button variant={'secondary'}>
					<Plus />
					Add song
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Add New Song</DialogTitle>
					<DialogDescription>Add a new song to the music library</DialogDescription>
				</DialogHeader>
				<div className="space-y-4 py-4">
					<input
						hidden
						type="file"
						accept="audio/*"
						ref={audioInputRef}
						onChange={handleAudioChange}
						disabled={isLoadingCreateSong}
					/>

					<input
						hidden
						type="file"
						accept="image/*"
						ref={imageInputRef}
						onChange={(e) => setFiles((prev) => ({ ...prev, image: e.target.files![0] }))}
						disabled={isLoadingCreateSong}
					/>

					<div
						onClick={() => imageInputRef.current?.click()}
						className={cn(
							isLoadingCreateSong && 'pointer-events-none opacity-50',
							'flex items-center justify-center p-6 border-2 border-dashed border-gray-500 rounded-lg cursor-pointer'
						)}
					>
						<div className="text-center">
							{files.image ? (
								<div className="space-y-2">
									<div className="text-sm text-emerald-500">Image selected:</div>
									<div className="text-xs text-gray-400">{files.image.name.slice(0, 20)}</div>
								</div>
							) : (
								<>
									<div className="p-3 bg-zinc-800 rounded-full inline-block mb-2">
										<Upload className="h-6 w-6 text-gray-400" />
									</div>
									<div className="text-sm text-gray-400 mb-2">Upload artwork</div>
									<Button variant={'outline'} size="sm" className="text-xs">
										Choose File
									</Button>
								</>
							)}
						</div>
					</div>

					<div className={cn(isLoadingCreateSong && 'pointer-events-none opacity-50', 'space-y-2')}>
						<Label className="text-sm font-medium">Audio File</Label>
						<div className="flex items-center gap-2">
							<Button
								className="w-full"
								variant="outline"
								onClick={() => audioInputRef.current?.click()}
							>
								{files.audio ? files.audio.name.slice(0, 20) : 'Choose Audio File'}
							</Button>
						</div>
					</div>
				</div>

				<div
					className={cn(
						'overflow-hidden transition-all duration-500 ease-in-out',
						files.audio && files.image
							? 'max-h-[500px] opacity-100'
							: 'max-h-0 opacity-0 pointer-events-none'
					)}
				>
					<CreateSongForm form={form} onSubmit={onSubmit} loading={isLoadingCreateSong} />
				</div>
			</DialogContent>
		</Dialog>
	)
}
