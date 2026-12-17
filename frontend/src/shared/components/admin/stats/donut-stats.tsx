import React from 'react'
import { PieChart } from 'react-minimal-pie-chart'

interface Props {
	selected: number | undefined
	stats: {
		totalSongs: number
		totalAlbums: number
		totalArtists: number
		totalUsers: number
	}
	setSelected: React.Dispatch<React.SetStateAction<number | undefined>>
}

export const DonutStats: React.FC<Props> = ({ selected, stats, setSelected }) => {
	return (
		<div className="flex items-center ">
			<div>
				<PieChart
					data={[
						{
							title: 'Songs',
							value: stats?.totalSongs,
							color: '#10B981',
						},
						{
							title: 'Albums',
							value: stats?.totalAlbums,
							color: '#F59E0B',
						},
						{
							title: 'Artists',
							value: stats?.totalArtists,
							color: '#8B5CF6',
						},
						{
							title: 'Users',
							value: stats?.totalUsers,
							color: '#EF4444',
						},
					]}
					animate
					lineWidth={60}
					labelStyle={{
						fontSize: '16px',
						fontFamily: 'sans-serif',
					}}
					onClick={(event, index) => {
						setSelected(index)
						setSelected(index === selected ? undefined : index)
					}}
					segmentsShift={(index) => (index === selected ? 6 : 1)}
					radius={40}
				/>
			</div>
			<div className="flex flex-col md:flex-row  justify-between h-full gap-5">
				<div className="flex gap-2 items-center">
					<div className="rounded-full bg-[#10B981] w-5 h-5" />
					<div>Songs</div>
				</div>
				<div className="flex gap-2 items-center">
					<div className="rounded-full bg-[#F59E0B] w-5 h-5" />
					<div>Albums</div>
				</div>
				<div className="flex gap-2 items-center">
					<div className="rounded-full bg-[#8B5CF6] w-5 h-5" />
					<div>Artists</div>
				</div>
				<div className="flex gap-2 items-center">
					<div className="rounded-full bg-[#EF4444] w-5 h-5" />
					<div>Users</div>
				</div>
			</div>
		</div>
	)
}
