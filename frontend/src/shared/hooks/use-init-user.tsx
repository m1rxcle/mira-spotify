import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAuthStore } from '../store/use-auth-store'
import { useUserStore } from '../store/use-user-store'

/**
 *  This hook  is used to refresh the access token and fetch the user
 *  when the component mounts, or if refresh token not found user go to login page
 *
 */

export const useInitUser = () => {
	const navigate = useNavigate()

	useEffect(() => {
		const fetchUser = async () => {
			const success = await useAuthStore.getState().refreshAccessToken()
			if (success) {
				await useUserStore.getState().setFetchUser()
			}
			navigate('/auth/login', { replace: true })
		}

		fetchUser()
	}, [])
}
