import { useEffect } from 'react'

import { useAuthStore } from '../store/use-auth-store'
import { useUserStore } from '../store/use-user-store'

/**
 *  This hook  is used to refresh the access token and fetch the user
 *  when the component mounts, or if refresh token not found user go to login page
 *
 */

export const useInitUser = () => {
	useEffect(() => {
		const fetchUser = async () => {
			try {
				const success = await useAuthStore.getState().refreshAccessToken()

				if (success) {
					await useUserStore.getState().setFetchUser()
				}
			} catch (error) {
				console.error('❌ INITIALIZATION ERROR', error)
			} finally {
				useAuthStore.setState({ isInitializing: false })
			}
		}

		fetchUser()
	}, [])
}
