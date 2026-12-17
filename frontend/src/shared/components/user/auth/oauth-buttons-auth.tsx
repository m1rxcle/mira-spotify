import { RiGithubFill, RiGoogleFill } from '@remixicon/react'

import { Button } from '../../ui/button'

const OAuthButtonsAuth = () => {
	const authFromGoogle = () => {
		window.location.href = `${import.meta.env.VITE_SERVER_URL}/auth/google`
	}

	const authFromGithub = async () => {
		window.location.href = `${import.meta.env.VITE_SERVER_URL}/auth/github`
	}

	return (
		<>
			<Button onClick={authFromGoogle} className="w-full lg:w-3/7 lg:text-lg">
				<RiGoogleFill />
				Continue with Google
			</Button>
			<Button onClick={authFromGithub} className="w-full lg:w-3/7 lg:text-lg">
				<RiGithubFill />
				Continue with GitHub
			</Button>
		</>
	)
}

export default OAuthButtonsAuth
