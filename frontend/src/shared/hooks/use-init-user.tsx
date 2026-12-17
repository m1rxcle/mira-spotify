import { useEffect } from 'react'

import { useAuthStore } from '../store/use-auth-store'
import { useUserStore } from '../store/use-user-store'

/**
 *  This hook  is used to refresh the access token and fetch the user
 *  when the component mounts
 *
 */

export const useInitUser = () => {
	useEffect(() => {
		const fetchUser = async () => {
			const success = await useAuthStore.getState().refreshAccessToken()
			if (success) {
				await useUserStore.getState().setFetchUser()
			}
		}

		fetchUser()
	}, [])
}
