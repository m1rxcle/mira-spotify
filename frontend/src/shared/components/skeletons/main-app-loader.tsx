export const MainAppLoader = () => {
	return (
		<div className="w-full h-screen overflow-hidden relative">
			<div className="backdrop-blur-3xl h-screen flex items-center justify-center  mx-auto align-middle ">
				<img
					src="/spotify.png"
					className="w-50 h-50 opacity-80  inset-0 shadow-2xl animate-main-loader"
				/>
			</div>
			<video
				className="absolute top-0 left-0 w-full h-full object-cover z-[-1] pointer-events-none blur-2xl opacity-70 "
				autoPlay
				loop
				muted
				playsInline
				src="/video/auth.webm"
			/>
		</div>
	)
}
