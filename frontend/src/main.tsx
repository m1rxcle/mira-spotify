import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import App from './App.tsx'
import MainProvider from './providers/MainProvider.tsx'
import { useThemeStore } from './shared/store/use-theme-store.ts'

useThemeStore.getState().initTheme()

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<MainProvider>
			<App />
		</MainProvider>
	</StrictMode>
)
