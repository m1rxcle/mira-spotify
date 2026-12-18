const footerLinkClass =
	'text-sm md:text-base cursor-pointer transition-all duration-300 ease-in-out hover:bg-linear-to-r hover:from-emerald-400 hover:via-green-600 hover:to-emerald-400 hover:bg-clip-text hover:text-transparent'

export const Footer = () => {
	return (
		<footer className="flex flex-col items-start justify-between gap-6 md:flex-row">
			<div className="flex flex-col gap-2">
				<ul className="flex flex-col gap-1 md:gap-3 md:flex-row md:flex-wrap md:gap-x-6 md:gap-y-3">
					<li>
						<span className={footerLinkClass}>For Rights Holders</span>
					</li>
					<li>
						<span className={footerLinkClass}>Terms of Service</span>
					</li>
					<li>
						<span className={footerLinkClass}>Recommendation Guidelines (Russia)</span>
					</li>
					<li>
						<span className={footerLinkClass}>Privacy Policy</span>
					</li>
					<li>
						<span className={footerLinkClass}>Help Center</span>
					</li>
				</ul>

				<p className="mb-0 text-sm leading-5 text-gray-400 md:mb-10">
					React Spotify is provided for personal, non-commercial use.
				</p>
			</div>

			<div className="flex w-full flex-col items-start gap-2 text-sm font-bold text-gray-400 md:w-auto md:items-end md:mb-0">
				<p>© 2026 React Spotify</p>

				<p className="whitespace-nowrap">
					Built by{' '}
					<a
						href="https://github.com/m1rxcle"
						target="_blank"
						rel="noopener noreferrer"
						className="z-50 cursor-pointer bg-radial-to-r from-blue-800 via-purple-800 to-black bg-clip-text font-extrabold transition-opacity duration-300 hover:opacity-70"
					>
						Miracle
					</a>
				</p>
			</div>
		</footer>
	)
}
