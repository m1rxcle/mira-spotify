import React, { useEffect } from 'react'

import { SearchAndCreateSongs } from '@/shared/components/admin/songs/search-and-create-songs'
import { TableForSongs } from '@/shared/components/admin/songs/table-for-songs'
import { useAllSongs, useGetAllSongs, useIsLoadingAllSongs } from '@/shared/store/use-admin-store'

export const SongsPage = () => {
	const [localSearch, setLocalSearch] = React.useState<string>('')
	const allSongs = useAllSongs()
	const isLoading = useIsLoadingAllSongs()
	const getAllSongs = useGetAllSongs()

	useEffect(() => {
		const timer = setTimeout(() => {
			getAllSongs(localSearch)
		}, 400)
		return () => clearTimeout(timer)
	}, [getAllSongs, localSearch])

	return (
		<div className="flex flex-col gap-10 px-2 md:px-6 py-6">
			<h1 className="text-center text-2xl font-bold text-gray-300">All songs in your app</h1>
			<div>
				<SearchAndCreateSongs localSearch={localSearch} setLocalSearch={setLocalSearch} />

				<TableForSongs allSongs={allSongs} isLoading={isLoading} />
			</div>
		</div>
	)
}
