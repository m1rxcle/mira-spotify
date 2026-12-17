import { User2 } from 'lucide-react'
import React from 'react'

interface Props {
	size?: number
	imageUrl?: string
	imageSize?: number
}

export const ProfileImage: React.FC<Props> = ({ size, imageUrl, imageSize = 100 }) => {
	return (
		<div className="rounded-full p-1 bg-linear-to-r from-[#ff3f3f] to-[#4262f0]">
			{imageUrl ? (
				<img
					src={imageUrl}
					alt="profile"
					className={`rounded-full object-cover`}
					style={{ width: imageSize, height: imageSize }}
				/>
			) : (
				<User2 className="text-center mx-auto bg-gray-300  text-black rounded-full" size={size} />
			)}
		</div>
	)
}
