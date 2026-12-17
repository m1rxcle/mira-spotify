import { Moon, Sun } from 'lucide-react'

import { Button } from '../../ui/button'

import { useThemeStore } from '@/shared/store/use-theme-store'

export const ToggleThemeButton = ({ className }: { className?: string }) => {
	const { theme, setTheme } = useThemeStore()

	return (
		<div className={className}>
			{theme === 'light' ? (
				<Button onClick={() => setTheme('dark')}>
					<Moon />
				</Button>
			) : (
				<Button onClick={() => setTheme('light')}>
					<Sun />
				</Button>
			)}
		</div>
	)
}
