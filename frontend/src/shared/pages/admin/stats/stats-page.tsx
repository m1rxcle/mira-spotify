import { useEffect, useState } from 'react'

import { CardsForStats } from '@/shared/components/admin/stats/cards-for-stats'
import { DonutStats } from '@/shared/components/admin/stats/donut-stats'
import { EmptyStats } from '@/shared/components/admin/stats/empty-stats'
import { AdminStatsSkeleton } from '@/shared/components/skeletons/admin-stats-skeleton'
import { useGetStats, useLoading, useStats } from '@/shared/store/use-admin-store'
import { useUser } from '@/shared/store/use-user-store'

export const StatsPage = () => {
	const [selected, setSelected] = useState<number | undefined>()
	const getStats = useGetStats()
	const isLoading = useLoading()
	const user = useUser()

	const stats = useStats()

	useEffect(() => {
		getStats()
	}, [getStats])

	if (isLoading) {
		return <AdminStatsSkeleton />
	}

	if (!stats) {
		return <EmptyStats />
	}

	return (
		<div className="flex flex-col justify-between h-full gap-10 px-2 md:px-6 py-6">
			<div>
				<h1 className="text-center text-2xl font-bold text-gray-300">
					Welcome back, {user?.fullName}
				</h1>
			</div>
			<div>
				<h2 className="text-gray-500 mb-5">Overview</h2>
				<div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 mb-10">
					<CardsForStats stats={stats} />
				</div>
				<DonutStats selected={selected} setSelected={setSelected} stats={stats} />
			</div>
		</div>
	)
}
