import axios from 'axios'
import { Loader2, Music2Icon, Trash } from 'lucide-react'
import React from 'react'
import { toast } from 'sonner'

import { Button } from '../../ui/button'
import { Card, CardContent } from '../../ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'
import { ConfirmationModal } from '../confirmation-modal'

import {
	useDeleteSong,
	useGetAllSongs,
	useIsLoadingDeleteSong,
} from '@/shared/store/use-admin-store'
import type { Song } from '@/types'

interface Props {
	allSongs: Song[]
	isLoading: boolean

	className?: string
}

export const TableForSongs: React.FC<Props> = ({ allSongs, isLoading, className }) => {
	const [openDeleteModal, setOpenDeleteModal] = React.useState(false)
	const [selectedSongId, setSelectedSongId] = React.useState<string | null>(null)

	const deleteSong = useDeleteSong()
	const getAllSongs = useGetAllSongs()
	const isLoadingDeleteSong = useIsLoadingDeleteSong()

	const handleDeleteSong = async (songId: string) => {
		try {
			const msg = await deleteSong(songId)
			toast.success(msg)
		} catch (error) {
			if (axios.isAxiosError(error)) {
				toast.error(error.response?.data.message ?? 'Failed to delete song')
			}

			toast.error('Failed to delete song')
		} finally {
			setOpenDeleteModal(false)
			getAllSongs()
		}
	}

	return (
		<div className={className}>
			<Card>
				<CardContent className="">
					{isLoading ? (
						<div className="p-4">
							<Loader2 className="animate-spin w-10 h-10 text-center mx-auto" />
						</div>
					) : !isLoading && allSongs?.length > 0 ? (
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className="text-emerald-500 font-bold">№</TableHead>
									<TableHead className="text-emerald-500 font-bold hidden md:table-cell">
										Image
									</TableHead>
									<TableHead className="text-emerald-500 font-bold">Title</TableHead>
									<TableHead className="text-emerald-500 font-bold">Artist</TableHead>
									<TableHead className="text-emerald-500 font-bold">Actions</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{!isLoading &&
									!isLoadingDeleteSong &&
									allSongs?.map((song, index) => (
										<TableRow key={song._id}>
											<TableCell className="text-emerald-500 font-bold">{index + 1}</TableCell>
											<TableCell className="hidden md:table-cell">
												<img
													src={song.imageUrl}
													className="w-10 h-10 rounded-md"
													alt={song.title}
												/>
											</TableCell>
											<TableCell className="font-medium">{song.title}</TableCell>
											<TableCell className="font-medium max-w-20 truncate md:max-w-100">
												{song.artist}
											</TableCell>
											<TableCell className="text-center md:text-start cursor-pointer relative">
												<div
													className="bg-secondary rounded-md p-2 hover:bg-red-500 w-fit group transition-colors ease-in-out duration-300"
													onClick={() => {
														setOpenDeleteModal(true)
														setSelectedSongId(song._id)
													}}
												>
													<Trash className="size-4 md:size-5 group-hover:text-black transition-[colors, transform] ease-in-out duration-300 group-hover:scale-110" />
												</div>
											</TableCell>
										</TableRow>
									))}
							</TableBody>
						</Table>
					) : (
						<div>
							<div className="flex flex-col items-center justify-center py-12 px-4 text-center">
								<Music2Icon className="h-12 w-12 text-gray-300 mb-4" />
								<h3 className="text-lg font-medium text-emerald-500 mb-1">Songs not found</h3>

								<Button variant={'secondary'} className="cursor-default">
									<span className="ml-2">Please add your first song</span>
								</Button>
							</div>
						</div>
					)}
				</CardContent>
			</Card>
			<ConfirmationModal
				cancelButtonText="Cancel"
				confirmButtonText="Delete"
				headerDescription="You sure you want delete this song ?"
				headerTitle="Delete song"
				open={openDeleteModal}
				setOpen={setOpenDeleteModal}
				onClickConfirm={() => {
					if (selectedSongId) {
						handleDeleteSong(selectedSongId)
					}
				}}
			/>
		</div>
	)
}
