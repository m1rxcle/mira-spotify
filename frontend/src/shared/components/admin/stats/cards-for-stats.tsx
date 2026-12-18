import { Disc2Icon, MusicIcon, Users2Icon } from 'lucide-react'
import React from 'react'

import { Card, CardContent } from '../../ui/card'

import type { Stats } from '@/types'

interface Props {
	stats: Stats | null
}

export const CardsForStats: React.FC<Props> = ({ stats }) => {
	return (
		<>
			<Card>
				<CardContent>
					<div className="flex gap-5 items-center">
						<MusicIcon className="w-12 h-12 text-emerald-500" />
						<div>
							<p className="font-bold text-2xl text-emerald-500">{stats?.totalSongs}</p>
							<p className="text-xs md:text-md font-medium">Total Songs</p>
						</div>
					</div>
				</CardContent>
			</Card>
			<Card>
				<CardContent>
					<div className="flex gap-5 items-start md:items-center">
						<Disc2Icon className="w-12 h-12 text-emerald-500" />
						<div>
							<p className="font-bold text-2xl text-emerald-500">{stats?.totalAlbums}</p>
							<p className="text-md font-medium">Total Albums</p>
						</div>
					</div>
				</CardContent>
			</Card>
			<Card>
				<CardContent>
					<div className="flex gap-5 items-start md:items-center">
						<Disc2Icon className="w-12 h-12 text-emerald-500" />
						<div>
							<p className="font-bold text-2xl text-emerald-500">{stats?.totalArtists}</p>
							<p className="text-md font-medium">Total Artist</p>
						</div>
					</div>
				</CardContent>
			</Card>
			<Card>
				<CardContent>
					<div className="flex gap-5 items-start md:items-center">
						<Users2Icon className="w-12 h-12 text-emerald-500" />
						<div>
							<p className="font-bold text-2xl text-emerald-500">{stats?.totalUsers}</p>
							<p className="text-md font-medium">Total Users</p>
						</div>
					</div>
				</CardContent>
			</Card>
		</>
	)
}
