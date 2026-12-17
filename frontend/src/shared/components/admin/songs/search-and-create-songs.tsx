import { Search } from 'lucide-react'
import React from 'react'

import { CreateSongDialog } from './create-song-dialog'
import { Input } from '../../ui/input'

interface Props {
	localSearch: string
	setLocalSearch: React.Dispatch<React.SetStateAction<string>>
}

export const SearchAndCreateSongs: React.FC<Props> = ({ localSearch, setLocalSearch }) => {
	return (
		<div className="flex justify-between">
			<div className="relative mb-5">
				<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
				<Input
					type="text"
					value={localSearch}
					onChange={(e) => setLocalSearch(e.target.value)}
					className="pl-9 w-full sm:w-60"
					placeholder="Search..."
				/>
			</div>
			<CreateSongDialog />
		</div>
	)
}
