import { create } from 'zustand'

interface MascotStore {
	isInputFocused: boolean
	isPasswordInputFocused: boolean
	setIsInputFocused: (value: boolean) => void
	setPasswordInputFocused: (value: boolean) => void
}

export const useMascotStore = create<MascotStore>()((set, get) => ({
	isInputFocused: false,
	isPasswordInputFocused: false,

	setIsInputFocused: (value: boolean) => set({ isInputFocused: value }),
	setPasswordInputFocused: (value: boolean) => set({ isPasswordInputFocused: value }),
}))
