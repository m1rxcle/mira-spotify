import { Navigate, Outlet } from 'react-router-dom'

import { MainAppLoader } from '../../skeletons/main-app-loader'

import { useAuthStore } from '@/shared/store/use-auth-store'

export const ProtectedRoute = () => {
	const { isLoggedIn, isInitializing } = useAuthStore()

	if (isInitializing) {
		return <MainAppLoader />
	}

	if (!isLoggedIn) {
		return <Navigate to="/auth/login" replace />
	}

	return <Outlet />
}
