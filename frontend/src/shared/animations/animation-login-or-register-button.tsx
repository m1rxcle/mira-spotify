import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import React from 'react'

interface Props {
	isLogin?: boolean
	disabled?: boolean

	isLoading?: boolean
	className?: string
}

export const AnimationLoginOrRegisterButton: React.FC<Props> = ({
	disabled,
	isLogin,
	isLoading,
}) => {
	return (
		<motion.button
			disabled={disabled}
			type="submit"
			transition={{ type: 'spring', damping: 15, stiffness: 300 }}
			whileHover={{ scale: 1.01, y: -2 }}
			whileTap={{ scale: 1, y: 2 }}
			className="flex cursor-pointer items-center justify-center border-2 border-zinc-800 rounded-lg hover:border-emerald-500 hover:text-emerald-500 transition-colors ease-in-out duration-300"
		>
			{isLoading ? (
				<span>
					<Loader2 className="animate-spin w-8 h-8 p-1 text-emerald-500" />
				</span>
			) : !isLoading && isLogin ? (
				<span className="font-semibold text-md p-1">Login</span>
			) : (
				!isLoading && !isLogin && <span className="font-semibold text-md p-1">Register</span>
			)}
		</motion.button>
	)
}
