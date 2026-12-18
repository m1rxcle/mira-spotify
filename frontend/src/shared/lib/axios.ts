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
			const success = await useAuthStore.getState().refreshAccessToken()

			if (!success) {
				useAuthStore.getState().logout()
				window.location.replace('/auth/login')

				return Promise.reject(err)
			}

			const token = useAuthStore.getState().accessToken

			originalRequest.headers.Authorization = `Bearer ${token}`

			return axiosInstance(originalRequest)
		} catch (error) {
			useAuthStore.getState().logout()
			window.location.replace('/auth/login')

			return Promise.reject(error)
		}
	}
)
