import axios from 'axios'

import { useAuthStore } from '../store/use-auth-store'

const baseURL =
	import.meta.env.MODE === 'production'
		? import.meta.env.VITE_SERVER_URL
		: import.meta.env.VITE_DEV_SERVER_URL

// Обычные API-запросы — с interceptor
export const axiosInstance = axios.create({
	baseURL,
	withCredentials: true,
})

// Служебные запросы — без interceptor
export const refreshAxios = axios.create({
	baseURL,
	withCredentials: true,
})

axiosInstance.interceptors.request.use((config) => {
	const token = useAuthStore.getState().accessToken

	if (token) {
		config.headers.Authorization = `Bearer ${token}`
	}

	return config
})

let refreshPromise: Promise<boolean> | null = null

const refreshToken = () => {
	if (!refreshPromise) {
		refreshPromise = useAuthStore
			.getState()
			.refreshAccessToken()
			.finally(() => {
				refreshPromise = null
			})
	}

	return refreshPromise
}

axiosInstance.interceptors.response.use(
	(res) => res,
	async (err) => {
		const originalRequest = err.config

		if (!originalRequest || err.response?.status !== 401 || originalRequest._retry) {
			return Promise.reject(err)
		}

		// Не пытаемся обновлять токен при ошибках самих auth-endpoints
		const excludedUrls = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout']

		if (excludedUrls.some((url) => originalRequest.url?.includes(url))) {
			return Promise.reject(err)
		}

		originalRequest._retry = true

		try {
			const success = await refreshToken()

			if (!success) {
				return Promise.reject(err)
			}

			const token = useAuthStore.getState().accessToken

			originalRequest.headers.Authorization = `Bearer ${token}`

			return axiosInstance(originalRequest)
		} catch (error) {
			return Promise.reject(error)
		}
	}
)

axiosInstance.interceptors.request.use((config) => {
	const token = useAuthStore.getState().accessToken

	console.log('🚀 API REQUEST', {
		url: config.url,
		method: config.method,
		hasToken: Boolean(token),
		tokenPreview: token ? `${token.slice(0, 15)}...` : null,
	})

	if (token) {
		config.headers.Authorization = `Bearer ${token}`
	}

	return config
})

axiosInstance.interceptors.response.use(
	(res) => {
		console.log('✅ API RESPONSE', {
			url: res.config.url,
			status: res.status,
		})

		return res
	},
	async (err) => {
		console.log('❌ API ERROR', {
			url: err.config?.url,
			status: err.response?.status,
			message: err.response?.data?.message,
			hasToken: Boolean(useAuthStore.getState().accessToken),
		})
	}
)
