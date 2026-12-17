import { create } from 'zustand'

import { axiosInstance } from '@/shared/lib/axios'
import type { Song, Stats, UserData } from '@/types'

type CreateSongResponse = {
	song: Song
	message: string
}

type AdminStore = {
	allSongs: Song[]
	isAdmin: boolean
	stats: Stats | null
	allUsers: UserData[]
	isLoading: boolean
	isLoadingAllSongs: boolean
	isLoadingCreateSong: boolean
	isLoadingDeleteSong: boolean
	isLoadingGettingAllUsers: boolean
	isLoadingDeleteUser: boolean
	getStats: () => Promise<void>
	checkIsAdmin: () => Promise<void>
	getAllSongs: (query?: string) => Promise<void>
	createSong: (data: FormData) => Promise<CreateSongResponse>
	deleteSong: (songId: string) => Promise<string>
	getAllUsers: () => Promise<void>
	deleteUser: (id: string) => Promise<string>
}

export const useAdminStore = create<AdminStore>()((set) => ({
	allSongs: [],
	isAdmin: false,
	stats: null,
	allUsers: [],
	isLoading: false,
	isLoadingAllSongs: false,
	isLoadingCreateSong: false,
	isLoadingDeleteSong: false,
	isLoadingGettingAllUsers: false,
	isLoadingDeleteUser: false,

	checkIsAdmin: async () => {
		set({ isLoading: true })
		try {
			const response = await axiosInstance.get('/admin/checkAdmin')
			set({ isAdmin: response.data.admin })
		} catch (error) {
			set({ isAdmin: false })
			console.log('Error checking admin status', error)
		} finally {
			set({ isLoading: false })
		}
	},
	getStats: async () => {
		set({ isLoading: true })
		try {
			const response = await axiosInstance.get('/stats')
			set({ stats: response.data })
		} catch (error) {
			console.log('Error getting stats', error)
		} finally {
			set({ isLoading: false })
		}
	},
	getAllSongs: async (query = '') => {
		set({ isLoadingAllSongs: true })
		try {
			const response = await axiosInstance.post('/songs', { query })
			set({ allSongs: response.data })
		} catch (error) {
			console.log('Error getting all songs', error)
		} finally {
			set({ isLoadingAllSongs: false })
		}
	},
	createSong: async (data) => {
		set({ isLoadingCreateSong: true })
		try {
			const response = await axiosInstance.post('/admin/songs', data)

			return {
				song: response.data.song,
				message: response.data.message,
			}
		} catch (error) {
			console.log('Error creating song', error)
			throw error
		} finally {
			set({ isLoadingCreateSong: false })
		}
	},

	deleteSong: async (songId) => {
		set({ isLoadingDeleteSong: true })
		try {
			const response = await axiosInstance.delete(`/admin/songs/${songId}`)

			return response.data.message
		} catch (error) {
			console.log('Error deleting song', error)
			throw error
		} finally {
			set({ isLoadingDeleteSong: false })
		}
	},
	getAllUsers: async () => {
		set({ isLoadingGettingAllUsers: true })

		try {
			const response = await axiosInstance.get(`/admin/users`)

			console.log('Response users', response)

			set({ allUsers: response.data })
		} catch (error) {
			console.error('Error getting users', error)
			throw error
		} finally {
			set({ isLoadingGettingAllUsers: false })
		}
	},
	deleteUser: async (id) => {
		set({ isLoadingDeleteUser: true })
		try {
			const response = await axiosInstance.delete(`/admin/users/${id}`)

			return response.data.message
		} catch (error) {
			console.error('Error deleting user [Store]', error)
			throw error
		} finally {
			set({ isLoadingDeleteUser: false })
		}
	},
}))

export const useAdmin = () => useAdminStore((state) => state.isAdmin)
export const useStats = () => useAdminStore((state) => state.stats)
export const useLoading = () => useAdminStore((state) => state.isLoading)
export const useAllSongs = () => useAdminStore((state) => state.allSongs)
export const useAllUsers = () => useAdminStore((state) => state.allUsers)
export const useIsLoadingAllSongs = () => useAdminStore((state) => state.isLoadingAllSongs)
export const useIsLoadingCreateSong = () => useAdminStore((state) => state.isLoadingCreateSong)
export const useIsLoadingDeleteSong = () => useAdminStore((state) => state.isLoadingDeleteSong)
export const useIsLoadingGetAllUsers = () =>
	useAdminStore((state) => state.isLoadingGettingAllUsers)

export const useIsLoadingDeleteUser = () => useAdminStore((state) => state.isLoadingDeleteUser)
//actions
export const useGetStats = () => useAdminStore((state) => state.getStats)
export const useCheckIsAdmin = () => useAdminStore((state) => state.checkIsAdmin)
export const useGetAllSongs = () => useAdminStore((state) => state.getAllSongs)
export const useCreateSong = () => useAdminStore((state) => state.createSong)
export const useDeleteSong = () => useAdminStore((state) => state.deleteSong)
export const useGetAllUsers = () => useAdminStore((state) => state.getAllUsers)
export const useDeleteUser = () => useAdminStore((state) => state.deleteUser)
