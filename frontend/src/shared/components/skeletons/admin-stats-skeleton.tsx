import { Card, CardContent } from '../ui/card'
import { Skeleton } from '../ui/skeleton'

export const AdminStatsSkeleton = () => {
	return (
		<div className="space-y-8 my-5">
			{/* Header */}
			<div className="flex justify-center">
				<Skeleton className="h-8 w-[260px]" />
			</div>

			{/* Overview title */}
			<div>
				<Skeleton className="h-4 w-24 mb-5" />

				{/* Cards */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
					{Array.from({ length: 4 }).map((_, i) => (
						<Card key={i}>
							<CardContent>
								<div className="flex gap-5 items-center">
									{/* Icon placeholder */}
									<Skeleton className="h-12 w-12 rounded-full" />

									<div className="space-y-2">
										{/* Number */}
										<Skeleton className="h-7 w-20" />
										{/* Label */}
										<Skeleton className="h-4 w-24" />
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</div>
	)
}
