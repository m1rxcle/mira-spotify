import { RiGithubFill, RiGoogleFill } from '@remixicon/react'
import { Loader2 } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../../ui/button'

const OAuthButtonsAuth = () => {
	const [isLoadingOAuth, setIsLoadingOAuth] = useState(false)

	const handelAuth = (provider: string) => {
		setIsLoadingOAuth(true)
		window.location.href = `${import.meta.env.VITE_SERVER_URL}/${provider}`
	}

	return (
		<>
			<Button
				disabled={isLoadingOAuth}
				onClick={() => handelAuth('/auth/google')}
				className="w-full lg:w-3/7 lg:text-lg transition-all ease-in-out duration-200"
			>
				<RiGoogleFill />
				{isLoadingOAuth ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Continue with Google'}
			</Button>
			<Button
				disabled={isLoadingOAuth}
				onClick={() => handelAuth('/auth/github')}
				className="w-full lg:w-3/7 lg:text-lg"
			>
				<RiGithubFill />
				{isLoadingOAuth ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Continue with GitHub'}
			</Button>
		</>
	)
}

export default OAuthButtonsAuth
