import { Loader2 } from 'lucide-react'
import { Navigate, Outlet } from 'react-router-dom'

import { useAuthStore } from '@/shared/store/use-auth-store'

export const ProtectedRoute = () => {
	const { isLoggedIn, isInitializing } = useAuthStore()

	if (isInitializing) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<Loader2 className="animate-spin w-10 h-10" />
			</div>
		)
	}

	if (!isLoggedIn) {
		return <Navigate to="/auth/login" replace />
	}

	return <Outlet />
}
