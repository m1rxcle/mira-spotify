import { Loader2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { useMascotStore } from '@/shared/store/use-mascot-store'

import './mascot.css'

type LookPosition = {
	x: number
	y: number
}
const head = '/maskot/Head.png'

const leftPupil = '/maskot/left_eye.svg'
const leftEye = '/maskot/left_eye_pupil.svg'

const rightPupil = '/maskot/right_eye.svg'
const rightEye = '/maskot/right_eye_pupil.svg'

const mouth2 = '/maskot/mouth2.svg'
const mouth3 = '/maskot/mouth3.svg'
const mouth4 = '/maskot/mouth4.svg'

export default function Mascot() {
	const [isLoaded, setIsLoaded] = useState(false)

	const { isInputFocused, isPasswordInputFocused } = useMascotStore()

	const mascotRef = useRef<HTMLDivElement>(null)

	const [look, setLook] = useState<LookPosition>({
		x: 0,
		y: 0,
	})

	const maskotAssets = [
		'/maskot/Head.png',

		'/maskot/left_eye.svg',
		'/maskot/left_eye_pupil.svg',

		'/maskot/right_eye.svg',
		'/maskot/right_eye_pupil.svg',

		'/maskot/mouth2.svg',
		'/maskot/mouth3.svg',
		'/maskot/mouth4.svg',
	]

	useEffect(() => {
		let cancelled = false

		const preloadAssets = async () => {
			try {
				await Promise.all(
					maskotAssets.map(
						(src) =>
							new Promise<void>((resolve, reject) => {
								const img = new Image()

								img.onload = () => resolve()
								img.onerror = () => {
									reject(new Error(`Failed to load ${src}`))
									cancelled = true
								}

								img.src = src
							})
					)
				)

				if (!cancelled) setIsLoaded(true)
			} catch (error) {
				console.error('Failed to preload maskot assets: ', error)
			}
		}

		preloadAssets()

		return () => {
			cancelled = true
		}
	}, [])

	useEffect(() => {
		const handleMouseMove = (event: MouseEvent) => {
			if (!mascotRef.current) return

			const rect = mascotRef.current.getBoundingClientRect()

			const centerX = rect.left + rect.width / 2
			const centerY = rect.top + rect.height / 2

			const dx = (event.clientX - centerX) / (rect.width / 2)
			const dy = (event.clientY - centerY) / (rect.height / 2)

			setLook({
				x: Math.max(-1, Math.min(1, dx)) * 8,
				y: Math.max(-1, Math.min(1, dy)) * 12,
			})
		}

		window.addEventListener('mousemove', handleMouseMove)

		return () => {
			window.removeEventListener('mousemove', handleMouseMove)
		}
	}, [])

	if (!isLoaded) {
		return (
			<div className="maskot">
				<Loader2 className="animate-spin h-4 w-4" />
			</div>
		)
	}

	return (
		<div className="mascot" ref={mascotRef}>
			<img
				className="mascot-head"
				src={head}
				alt=""
				style={{
					transform: `translate(${look.x / 50}px, ${look.y / 50}px)`,
				}}
			/>

			{/* Left eye */}
			<div className={`mascot-eye mascot-left-eye ${isPasswordInputFocused ? 'closed' : ''}`}>
				<div className="mascot-eye-content">
					<img src={leftEye} alt="" />

					<img
						className="pupil"
						src={leftPupil}
						alt=""
						style={{
							transform: `translate(${look.x}px, ${look.y}px)`,
						}}
					/>
				</div>
			</div>

			{/* Right eye */}
			<div className={`mascot-eye mascot-right-eye ${isPasswordInputFocused ? 'closed' : ''}`}>
				<div className="mascot-eye-content">
					<img src={rightEye} alt="" />

					<img
						className="pupil"
						src={rightPupil}
						alt=""
						style={{
							transform: `translate(${look.x}px, ${look.y}px)`,
						}}
					/>
				</div>
			</div>

			<div className="mascot-mouth-wrapper">
				<img
					className={`mascot-mouth ${isInputFocused && !isPasswordInputFocused ? 'active' : ''}`}
					src={mouth2}
					alt=""
					style={{
						transform: `translate(${look.x / 20}px, ${look.y / 20}px)`,
					}}
				/>

				<img
					className={`mascot-mouth ${!isInputFocused && !isPasswordInputFocused ? 'active' : ''}`}
					src={mouth3}
					alt=""
					style={{
						transform: `translate(${look.x / 20}px, ${look.y / 20}px)`,
					}}
				/>

				<img
					className={`mascot-mouth ${isPasswordInputFocused ? 'active' : ''}`}
					src={mouth4}
					alt=""
					style={{
						transform: `translate(${look.x / 20}px, ${look.y / 20}px)`,
					}}
				/>
			</div>
		</div>
	)
}
