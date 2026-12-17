import { Loader2 } from 'lucide-react'
import React from 'react'
import { useForm } from 'react-hook-form'

import { Button } from '../../ui/button'
import { Card, CardContent } from '../../ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form'
import { Input } from '../../ui/input'
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from '../../ui/select'

import { type CreateSongSchemaType } from '@/shared/schemas/create-song.schema'

interface Props {
	form: ReturnType<typeof useForm<CreateSongSchemaType>>
	loading: boolean
	onSubmit: (values: CreateSongSchemaType) => void
	className?: string
}

export const CreateSongForm: React.FC<Props> = ({ form, loading, onSubmit, className }) => {
	return (
		<div className={className}>
			<Card>
				<CardContent className={loading ? 'opacity-50 pointer-events-none' : ''}>
					<Form {...form}>
						<form className="grid grid-cols-1  gap-2 " onSubmit={form.handleSubmit(onSubmit)}>
							<FormField
								control={form.control}
								name="title"
								disabled={loading}
								render={({ field }) => (
									<FormItem>
										<FormLabel htmlFor="title" className="text-sm">
											Title
										</FormLabel>
										<FormControl>
											<Input
												className="h-8 font-medium md:text-sm"
												id="title"
												type="text"
												placeholder="Lost yourself"
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="artist"
								disabled={loading}
								render={({ field }) => (
									<FormItem>
										<FormLabel htmlFor="artist" className="text-sm">
											Artist
										</FormLabel>
										<FormControl>
											<Input
												className="h-8 font-medium md:text-sm"
												id="artist"
												type="text"
												placeholder="Eminem"
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="albumId"
								disabled={loading}
								render={() => (
									<FormItem>
										<FormLabel htmlFor="albumId" className="text-sm">
											Album(Optional)
										</FormLabel>
										<FormControl>
											<Select>
												<SelectTrigger className="w-full ">
													<SelectValue placeholder="Select an album" />
												</SelectTrigger>
												<SelectContent>
													<SelectGroup>
														<SelectLabel>Albums</SelectLabel>
													</SelectGroup>
												</SelectContent>
											</Select>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="duration"
								disabled={loading}
								render={({ field }) => (
									<FormItem>
										<FormLabel htmlFor="duration" className="text-sm">
											Duration
										</FormLabel>
										<FormControl>
											<Input
												className="h-8 font-medium md:text-sm"
												id="duration"
												type="text"
												placeholder="alan@turing.com"
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							<Button disabled={loading} type="submit" variant="secondary" className="mt-5">
								{loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <span>Create</span>}
							</Button>
						</form>
					</Form>
				</CardContent>
			</Card>
		</div>
	)
}
