import { zodResolver } from '@hookform/resolvers/zod'
import React, { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { Checkbox } from '../../ui/checkbox'
import { ShowPasswordButton } from './show-password-button'

import { AnimationLoginOrRegisterButton } from '@/shared/animations/animation-login-or-register-button'
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/shared/components/ui/form'
import { Input } from '@/shared/components/ui/input'
import { RegisterSchema, type RegisterSchemaType } from '@/shared/schemas/register-schema'
import { useIsLoadingRegister, useSetRegisterValues } from '@/shared/store/use-auth-store'
import { useMascotStore } from '@/shared/store/use-mascot-store'
interface Props {
	setTakeFirstName: Dispatch<SetStateAction<string>>
	setTakeLastName: Dispatch<SetStateAction<string>>
	setTakeEmail: Dispatch<SetStateAction<string>>
}

export const RegisterForm: React.FC<Props> = ({
	setTakeEmail,
	setTakeFirstName,
	setTakeLastName,
}) => {
	const [showPassword, setShowPassword] = useState(false)
	const [showRepeatPassword, setShowRepeatPassword] = useState(false)

	const { setIsInputFocused, setPasswordInputFocused } = useMascotStore()

	const inputRef = useRef<HTMLFormElement>(null)

	useEffect(() => {
		const handleClickAway = (event: MouseEvent) => {
			if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
				setIsInputFocused(false)
				setPasswordInputFocused(false)
			}
		}

		document.addEventListener('mousedown', handleClickAway)

		return () => {
			document.removeEventListener('mousedown', handleClickAway)
		}
	}, [setIsInputFocused, setPasswordInputFocused])

	const router = useNavigate()
	const setRegisterValues = useSetRegisterValues()
	const isLoadingRegister = useIsLoadingRegister()

	const form = useForm<RegisterSchemaType>({
		resolver: zodResolver(RegisterSchema),
		defaultValues: {
			firstName: '',
			lastName: '',
			email: '',
			password: '',
			repeatPassword: '',
			personalDataConsent: false,
		},
	})

	const onSubmit = async (values: RegisterSchemaType) => {
		const result = await setRegisterValues(values)

		if (result.success) {
			toast.success(result.message)
			router('/auth/login')
		} else {
			toast.error(result.message)
		}
	}
	return (
		<Form {...form}>
			<form
				ref={inputRef}
				className="grid gap-2 space-y-0 md:space-y-2"
				onSubmit={form.handleSubmit(onSubmit)}
			>
				<FormField
					control={form.control}
					name="firstName"
					render={({ field }) => {
						return (
							<FormItem>
								<FormLabel htmlFor="firstName" className="text-base md:text-xl">
									First Name
								</FormLabel>
								<FormControl>
									<Input
										disabled={isLoadingRegister}
										className="font-medium text-sm md:text-xl"
										id="firstName"
										type="text"
										placeholder="Alan"
										onFocus={() => {
											setPasswordInputFocused(false)
											setIsInputFocused(true)
										}}
										{...field}
										onInput={(e) => {
											e.preventDefault()
											setTakeFirstName(e.currentTarget.value)
										}}
									/>
								</FormControl>
								<FormMessage className="text-xs" />
							</FormItem>
						)
					}}
				/>
				<FormField
					control={form.control}
					name="lastName"
					render={({ field }) => (
						<FormItem>
							<FormLabel htmlFor="lastName" className="text-base md:text-xl">
								Last Name
							</FormLabel>
							<FormControl>
								<Input
									disabled={isLoadingRegister}
									className="font-medium text-sm md:text-xl"
									id="lastName"
									type="text"
									placeholder="Turing"
									{...field}
									onInput={(e) => {
										e.preventDefault()
										setTakeLastName(e.currentTarget.value)
									}}
									onFocus={() => {
										setPasswordInputFocused(false)
										setIsInputFocused(true)
									}}
								/>
							</FormControl>
							<FormMessage className="text-xs" />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="email"
					render={({ field }) => (
						<FormItem>
							<FormLabel htmlFor="name" className="text-base md:text-xl">
								Email
							</FormLabel>
							<FormControl>
								<Input
									disabled={isLoadingRegister}
									className="font-medium text-sm md:text-xl"
									id="name"
									type="text"
									placeholder="alan@turing.com"
									{...field}
									onInput={(e) => {
										e.preventDefault()
										setTakeEmail(e.currentTarget.value)
									}}
									onFocus={() => {
										setPasswordInputFocused(false)
										setIsInputFocused(true)
									}}
								/>
							</FormControl>
							<FormMessage className="text-xs" />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="password"
					render={({ field }) => (
						<FormItem className="relative">
							<FormLabel htmlFor="password" className="text-base md:text-xl">
								Password
							</FormLabel>
							<FormControl>
								<div className="relative flex items-center">
									<Input
										disabled={isLoadingRegister}
										className="font-medium text-sm md:text-xl"
										id="password"
										type={showPassword ? 'text' : 'password'}
										placeholder="***********"
										{...field}
										onFocus={() => setPasswordInputFocused(true)}
									/>
									<ShowPasswordButton
										setShowPassword={setShowPassword}
										showPassword={showPassword}
									/>
								</div>
							</FormControl>

							<FormMessage className="text-xs" />
						</FormItem>
					)}
				/>

				<FormField
					control={form.control}
					name="repeatPassword"
					render={({ field }) => (
						<FormItem>
							<FormLabel htmlFor="repeatPassword" className="text-base md:text-xl">
								Repeat Password
							</FormLabel>
							<FormControl>
								<div className="relative flex items-center">
									<Input
										disabled={isLoadingRegister}
										className="font-medium text-sm md:text-xl"
										id="repeatPassword"
										type={showRepeatPassword ? 'text' : 'password'}
										placeholder="***********"
										{...field}
										onFocus={() => setPasswordInputFocused(true)}
									/>
									<ShowPasswordButton
										setShowPassword={setShowRepeatPassword}
										showPassword={showRepeatPassword}
									/>
								</div>
							</FormControl>
							<FormMessage className="text-xs" />
						</FormItem>
					)}
				/>

				<FormField
					control={form.control}
					name="personalDataConsent"
					render={({ field }) => (
						<FormItem>
							<FormControl>
								<div className="flex gap-2 items-center">
									<Checkbox
										checked={field.value}
										onCheckedChange={field.onChange}
										id="personalDataConsent"
										disabled={isLoadingRegister}
									/>
									<p className="text-sm opacity-90">Consent to the processing of personal data</p>
								</div>
							</FormControl>

							<FormMessage />
						</FormItem>
					)}
				/>
				<AnimationLoginOrRegisterButton
					isLoading={isLoadingRegister}
					disabled={isLoadingRegister}
					isLogin={false}
				/>
			</form>
		</Form>
	)
}
