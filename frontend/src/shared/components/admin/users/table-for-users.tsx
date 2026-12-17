import { Loader2, Trash, User, User2 } from 'lucide-react'
import React, { useState } from 'react'
import { toast } from 'sonner'

import { Card, CardContent } from '../../ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'
import { ConfirmationModal } from '../confirmation-modal'

import { useDeleteUser, useGetAllUsers } from '@/shared/store/use-admin-store'
import type { UserData } from '@/types'

interface Props {
	users: UserData[]
	isLoadingGetAllUsers: boolean
	className?: string
}

export const TableForUsers: React.FC<Props> = ({ users, isLoadingGetAllUsers, className }) => {
	const [openModal, setOpenModal] = useState(false)
	const [selectedUser, setSelectedUser] = useState<UserData>()

	const deleteUser = useDeleteUser()
	const getAllUsers = useGetAllUsers()

	const handleDeleteUser = async (id: string) => {
		try {
			const msg = await deleteUser(id)

			toast.success(msg)
			await getAllUsers()
		} catch (error) {
			console.error('Error deleting user fnc', error)
			toast.error('Error was occurred in [handleDeleteUser] please try again later...')
		} finally {
			setOpenModal(false)
		}
	}

	return (
		<div className={className}>
			<Card>
				<CardContent>
					{isLoadingGetAllUsers && (
						<div className="min-h-30 md:min-h-50 flex justify-center h-full items-center">
							<Loader2 className="animate-spin w-10 h-10 text-center mx-auto" />
						</div>
					)}
					{!isLoadingGetAllUsers && users?.length > 0 && (
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className="text-emerald-500 font-bold">№</TableHead>
									<TableHead className="text-emerald-500 font-bold hidden md:table-cell">
										Avatar
									</TableHead>
									<TableHead className="text-emerald-500 font-bold">Email</TableHead>
									<TableHead className="text-emerald-500 font-bold">Full Name</TableHead>
									<TableHead className="text-emerald-500 font-bold">Actions</TableHead>
								</TableRow>
							</TableHeader>

							<TableBody>
								{users?.map((user, index) => (
									<TableRow key={user._id}>
										<TableCell className="text-emerald-500 font-bold">{index + 1}</TableCell>
										<TableCell className="hidden md:table-cell">
											{user.imageUrl ? (
												<img
													src={user.imageUrl}
													className="w-10 h-10 rounded-md"
													alt={user.fullName}
												/>
											) : (
												<User2 className="size-8 bg-gray-300  text-black rounded-full" />
											)}
										</TableCell>
										<TableCell className="max-w-20 truncate md:max-w-100">{user.email}</TableCell>
										<TableCell className="font-medium">{user.fullName}</TableCell>
										<TableCell className="text-center md:text-start cursor-pointer relative">
											<div
												onClick={() => {
													setOpenModal(true)
													setSelectedUser(user)
												}}
												className="bg-secondary rounded-md p-2 hover:bg-red-500 w-fit group transition-colors ease-in-out duration-300"
											>
												<Trash className="size-4 md:size-5 group-hover:text-black transition-[colors, transform] ease-in-out duration-300 group-hover:scale-110" />
											</div>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					)}
					{!isLoadingGetAllUsers && users?.length === 0 && (
						<div>
							<div className="flex flex-col items-center justify-center py-12 px-4 text-center">
								<User className="h-12 w-12 text-gray-300 mb-4" />
								<h3 className="text-lg font-medium text-emerald-500 mb-1">User not found</h3>
							</div>
						</div>
					)}
				</CardContent>
			</Card>
			<ConfirmationModal
				cancelButtonText="Cancel"
				confirmButtonText="Delete"
				headerDescription="You sure you want delete this user ?"
				headerTitle={`Deleting user ${selectedUser?.fullName}`}
				open={openModal}
				setOpen={setOpenModal}
				onClickConfirm={() => {
					handleDeleteUser(selectedUser ? selectedUser._id : '')
				}}
			/>
		</div>
	)
}
