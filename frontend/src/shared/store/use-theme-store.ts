import { create } from 'zustand'

type Theme = 'system' | 'light' | 'dark'

interface ThemeStore {
	theme: Theme
	resolvedTheme: 'light' | 'dark'
	setTheme: (theme: Theme) => void
	initTheme: () => void
}

export const useThemeStore = create<ThemeStore>()((set, get) => ({
	theme: 'system',
	resolvedTheme: 'light',

	setTheme: (theme) => {
		localStorage.setItem('theme', theme)
		set({ theme })
		get().initTheme()
	},

	initTheme: () => {
		const stored = (localStorage.getItem('theme') as Theme) ?? 'system'
		const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

		const resolved = stored === 'system' ? (prefersDark ? 'dark' : 'light') : stored

		if (resolved === 'dark') {
			document.documentElement.classList.add('dark')
		} else {
			document.documentElement.classList.remove('dark')
		}

		set({ theme: stored, resolvedTheme: resolved })
	},
}))
