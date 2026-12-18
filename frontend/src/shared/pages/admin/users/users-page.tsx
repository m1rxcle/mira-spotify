import { useEffect } from 'react'

import { TableForUsers } from '@/shared/components/admin/users/table-for-users'
import {
	useAllUsers,
	useGetAllUsers,
	useIsLoadingGetAllUsers,
} from '@/shared/store/use-admin-store'

export const UsersPage = () => {
	const getAllUsers = useGetAllUsers()
	const allUsers = useAllUsers()
	const isLoadingGetAllUsers = useIsLoadingGetAllUsers()

	useEffect(() => {
		getAllUsers()
	}, [getAllUsers])

	return (
		<section className="flex flex-col gap-10 md:px-6 px-2 py-6">
			<h1 className="text-center text-2xl font-bold text-gray-300">All users in your app</h1>
			<TableForUsers users={allUsers} isLoadingGetAllUsers={isLoadingGetAllUsers} />
		</section>
	)
}
