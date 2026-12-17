import { AuthTemplate } from '@/shared/components/user/auth/auth-template'
import { LoginForm } from '@/shared/components/user/auth/login-form'

export const LoginPage = () => {
	return (
		<div className="relative flex justify-center items-center h-screen overflow-y-hidden">
			<div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />
			<div className="absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

			<div className=" [corner-shape:scoop_round_round_round] md:rounded-tl-[50px] relative bg-zinc-800/30 h-full rounded-none md:h-fit md:rounded-2xl border border-gray-500/40  backdrop-blur-2xl shadow shadow-gray-500/30 py-10 px-3 lg:py-20 lg:px-20">
				<div className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-indigo-400/60 to-transparent" />
				<div className="flex flex-col justify-center items-center">
					<div className="grid grid-cols-1 lg:grid-cols-2 justify-between items-start gap-10">
						<AuthTemplate isLogin />
						<div>
							<LoginForm />
						</div>
					</div>
				</div>
				<div className="absolute inset-x-100 bottom-0 h-px bg-linear-to-r from-transparent via-indigo-400/60 to-transparent" />
			</div>
		</div>
	)
}
