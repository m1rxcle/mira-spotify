import {
	RiHeart2Line,
	RiMusic2Line,
	RiSearch2Line,
	RiUser3Line,
	RiUser6Line,
} from '@remixicon/react'
import { motion } from 'framer-motion'
import { LayoutDashboardIcon } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

import { ProfileImage } from '../profile/profile-image'
import SingInOAuthButtons from '../sign-in-buttons'
import { HoverPopoverSideBar } from './hover-popover-side-bar'

import ChangeSizeSideBar from '@/shared/lib/change-size-sidebar'
import { cn } from '@/shared/lib/utils'
import { useAdmin } from '@/shared/store/use-admin-store'
import { useCollapsed } from '@/shared/store/use-music-store'
import { useUser } from '@/shared/store/use-user-store'

const NAV_ITEMS = [
	{
		label: 'Home',
		href: '/',
		icon: RiMusic2Line,
	},
	{
		label: 'Search',
		href: '/search',
		icon: RiSearch2Line,
	},
	{
		label: 'Library',
		href: '/library',
		icon: RiHeart2Line,
	},
	{
		label: 'Account',
		href: '/profile',
		icon: RiUser6Line,
	},
]

const SideBar = () => {
	const collapsed = useCollapsed()
	const isAdmin = useAdmin()
	const user = useUser()

	return (
		<>
			{/*  Desktop sidebar */}
			<aside
				className={cn(
					collapsed ? 'w-24' : 'md:w-24 lg:w-56',
					`hidden md:flex md:flex-col md:items-center md:py-8 md:px-4 md:justify-between md:h-screen md:bg-black md:backdrop-blur-md md:z-10 transition-all duration-300 ease-in-out `
				)}
			>
				<div className="flex flex-col gap-2 items-center w-full group relative ">
					<div className="w-full">
						<Link to="/" className="flex flex-row justify-center gap-2 items-center">
							<div className="w-12 h-12">
								<img src="/spotify.png" className="w-full h-full" />
							</div>
							<div
								className={cn(
									collapsed
										? 'lg:opacity-0 lg:scale-x-0 lg:w-0 lg:overflow-hidden'
										: 'lg:opacity-100 lg:scale-100 lg:scale-x-100 lg:w-auto ',
									'transition-transform ease-in-out duration-500 origin-left opacity-0 scale-0 scale-x-0 w-0 '
								)}
							>
								<div className="flex flex-col  items-start">
									<h1 className="text-emerald-500 font-medium text-md leading-none">React</h1>
									<h2 className="font-extrabold text-emerald-500 w-full text-3xl leading-none">
										Spotify
									</h2>
								</div>
							</div>
						</Link>
					</div>
					<div
						className={cn(
							collapsed
								? 'opacity-0 scale-x-0 w-0 overflow-hidden mb-0'
								: 'lg:opacity-100 lg:scale-100 lg:scale-x-100 lg:w-auto mb-20',
							'transition-transform ease-in-out duration-500 origin-left opacity-0 scale-0 scale-x-0 w-0 '
						)}
					>
						<p className="text-sm font-medium text-emerald-500">Most popular musics here</p>
					</div>
					<ChangeSizeSideBar />
				</div>

				<div className="flex flex-col justify-between h-full items-center mb-10">
					<div className="flex flex-col gap-10 ">
						{NAV_ITEMS.map((item) => (
							<NavLink
								key={item.href}
								to={item.href}
								className={({ isActive }) => (isActive ? 'text-emerald-500' : 'text-white/70')}
							>
								<div className="flex gap-2 group relative">
									<item.icon className="hover:text-emerald-500 transition-colors ease-in-out duration-700" />
									<div
										className={cn(
											collapsed ? 'opacity-0  w-0' : 'lg:opacity-100 lg:scale-100  lg:w-auto',
											` hover:text-emerald-500 transition-all ease-in-out duration-300 w-0 opacity-0`
										)}
									>
										<span>{item.label}</span>
									</div>
									<HoverPopoverSideBar collapsed={collapsed} item={item} />
								</div>
							</NavLink>
						))}
					</div>

					<div className="flex flex-col gap-4 items-center justify-center ">
						{isAdmin && (
							<motion.div
								transition={{ type: 'spring', damping: 15, stiffness: 300 }}
								whileHover={{ scale: 1.05, y: -2 }}
								whileTap={{ scale: 0.9, y: 2 }}
								className="flex cursor-pointer items-center justify-center border-2 border-zinc-800 rounded-2xl hover:border-emerald-500 hover:text-emerald-500 transition-colors ease-in-out duration-300"
							>
								<Link to={'/admin/dashboard'} className="flex items-center p-4">
									<LayoutDashboardIcon
										className={collapsed ? 'size-4 mr-2 translate-x-1' : 'size-4 lg:mr-2'}
									/>
									<span className={collapsed ? 'hidden' : 'md:hidden md:translate-x-1 lg:block '}>
										Admin Dashboard
									</span>
								</Link>
							</motion.div>
						)}
					</div>
				</div>

				<div className="flex flex-col">
					{user ? (
						<ProfileImage imageSize={collapsed ? 40 : 70} size={50} imageUrl={user?.imageUrl} />
					) : (
						<SingInOAuthButtons />
					)}
				</div>
			</aside>

			{/*  Mobile sidebar */}
			<aside className="md:hidden sticky bottom-4 w-full h-10 bg-black mt-6">
				<div className="px-4 flex items-center gap-4 justify-between">
					<NavLink
						to="/"
						className={({ isActive }) => (isActive ? 'text-emerald-500' : 'text-white/70')}
					>
						<div className="flex gap-2 ">
							<RiMusic2Line />
						</div>
					</NavLink>
					<NavLink
						to="/search"
						className={({ isActive }) => (isActive ? 'text-emerald-500' : 'text-white/70')}
					>
						<div className="flex gap-2 ">
							<RiSearch2Line />
						</div>
					</NavLink>
					<NavLink
						to="/library"
						className={({ isActive }) => (isActive ? 'text-emerald-500' : 'text-white/70')}
					>
						<div className="flex gap-2 ">
							<RiHeart2Line />
						</div>
					</NavLink>
					<NavLink
						to="/profile"
						className={({ isActive }) => (isActive ? 'text-emerald-500' : 'text-white/70')}
					>
						<div className="flex gap-2 ">
							{!user ? <RiUser3Line /> : <ProfileImage size={22} imageUrl={user?.imageUrl} />}
						</div>
					</NavLink>
				</div>
			</aside>
		</>
	)
}

export default SideBar
