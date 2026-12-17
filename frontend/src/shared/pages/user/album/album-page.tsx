import { RiHeart2Fill, RiHeart2Line, RiPauseMiniFill, RiPlayMiniFill } from '@remixicon/react'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'

import CurrentAlbumSkeleton from '@/shared/components/skeletons/current-album-skeleton'
import { Footer } from '@/shared/components/user/footer'
import RenderSongs from '@/shared/components/user/songs/render-songs'
import {
	useCurrentAlbum,
	useIsLoadingCurrentAlbum,
	useSetFetchAlbumById,
} from '@/shared/store/use-music-store'
import {
	usePlayerCurrentSong,
	usePlayerIsPlaying,
	usePlayerPlayAlbum,
	usePlayerTogglePlay,
} from '@/shared/store/use-player-store'
import {
	useFeaturedAlbums,
	useGetFeaturedAlbums,
	useToggleFeaturedAlbums,
	useUser,
} from '@/shared/store/use-user-store'

const AlbumPage = () => {
	const { albumId } = useParams()

	// store
	const currentAlbum = useCurrentAlbum()
	const isLoadingCurrentAlbum = useIsLoadingCurrentAlbum()
	const currentSong = usePlayerCurrentSong()
	const isPlaying = usePlayerIsPlaying()
	const featuredAlbums = useFeaturedAlbums()
	const user = useUser()
	//setters from store
	const setFetchAlbumById = useSetFetchAlbumById()
	const togglePlay = usePlayerTogglePlay()
	const playAlbum = usePlayerPlayAlbum()
	const toggleFeaturedAlbums = useToggleFeaturedAlbums()
	const getFeaturedAlbums = useGetFeaturedAlbums()

	useEffect(() => {
		setFetchAlbumById(albumId || '')
	}, [setFetchAlbumById, albumId])

	useEffect(() => {
		if (!user) return
		getFeaturedAlbums()
	}, [getFeaturedAlbums, user])
	const handlePlayAlbumButton = () => {
		if (!currentAlbum) return
		const isCurrentAlbumPlaying = currentAlbum?.songs.some((song) => song._id === currentSong?._id)
		if (isCurrentAlbumPlaying) togglePlay()
		else {
			playAlbum(currentAlbum?.songs)
		}
	}

	if (isLoadingCurrentAlbum || !currentAlbum) return <CurrentAlbumSkeleton />

	const isFeaturedAlbum = featuredAlbums.some(
		(featuredAlbum) => featuredAlbum._id.toString() === currentAlbum?._id
	)

	return (
		<div className="h-full w-full ">
			<div className="relative min-h-full mb-20">
				<div className="absolute inset-0 bg-linear-to-b from-[#5c5c5c] via-transparent to-transparent pointer-events-none -z-10"></div>
				<div className="flex flex-col items-start gap-15 px-6 pt-5 md:pt-16">
					<div className="flex md:flex-row flex-col items-center w-full justify-start gap-5 ">
						<h3 className="text-gray-400 md:hidden">Album</h3>
						<img
							src={currentAlbum?.imageUrl}
							alt={currentAlbum?.title}
							className="w-55 h-55 rounded-lg object-cover"
						/>
						<div className="flex flex-col gap-8">
							<div className="flex flex-col items-start justify-start">
								<h3 className="text-gray-400 hidden md:inline">Album</h3>
								<h1 className="text-5xl font-extrabold">{currentAlbum?.title}</h1>
							</div>
							<div className="flex items-center md:items-start md:justify-start justify-center gap-2">
								<h2 className="text-gray-400">{currentAlbum?.artist}</h2>
								<p>●</p>
								<p className="text-gray-400">{currentAlbum?.releaseYear}</p>
							</div>
							<div className="flex items-center justify-center md:items-start md:justify-start gap-4 ">
								<div
									onClick={() => toggleFeaturedAlbums(currentAlbum._id)}
									className="bg-[#FFFFFF14] hover:bg-[#FFFFFF1A] p-2 cursor-pointer rounded-full flex items-center justify-center hover:scale-110 transition-all ease-in-out duration-300"
								>
									{isFeaturedAlbum ? (
										<RiHeart2Fill
											size={40}
											className=" text-white transition-all ease-in-out duration-300"
										/>
									) : (
										<RiHeart2Line
											size={40}
											className="hover:text-white text-gray-400 transition-all ease-in-out duration-300"
										/>
									)}
								</div>
								<div
									onClick={handlePlayAlbumButton}
									className="bg-emerald-500 p-2 cursor-pointer rounded-full flex items-center justify-center hover:scale-110 transition-all ease-in-out duration-300"
								>
									{currentAlbum && isPlaying ? (
										<RiPauseMiniFill
											size={40}
											className="text-black transition-all ease-in-out duration-300"
										/>
									) : (
										<RiPlayMiniFill
											size={40}
											className="text-black transition-all ease-in-out duration-300"
										/>
									)}
								</div>
							</div>
						</div>
					</div>
					<div className="w-full">
						<RenderSongs songs={currentAlbum.songs} className="flex flex-col" />
					</div>
					<Footer />
				</div>
			</div>
		</div>
	)
}

export default AlbumPage
