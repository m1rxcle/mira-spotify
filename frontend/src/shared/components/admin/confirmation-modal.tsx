import { DialogDescription } from '@radix-ui/react-dialog'
import React from 'react'

import { Button } from '../ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'

interface Props {
	open: boolean
	headerTitle: string
	headerDescription: string
	confirmButtonText: string
	cancelButtonText: string
	onClickConfirm: () => void
	setOpen: React.Dispatch<React.SetStateAction<boolean>>
	className?: string
}

export const ConfirmationModal: React.FC<Props> = ({
	headerTitle,
	headerDescription,
	confirmButtonText,
	cancelButtonText,
	open,
	setOpen,
	onClickConfirm,
	className,
}) => {
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{headerTitle}</DialogTitle>
					<DialogDescription>{headerDescription}</DialogDescription>
				</DialogHeader>
				<Button onClick={onClickConfirm} variant={'destructive'}>
					{confirmButtonText}
				</Button>
				<Button onClick={() => setOpen(false)} variant={'outline'}>
					{cancelButtonText}
				</Button>
			</DialogContent>
		</Dialog>
	)
}
