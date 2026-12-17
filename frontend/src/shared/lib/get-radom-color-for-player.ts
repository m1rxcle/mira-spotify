import { COLORS } from './data'

/**
 *  Function to get random color
 * @returns string with random color from array of colors "./data.ts"
 */

export const getRandomColorsForPlayer = (): string => {
	const randomIndex = Math.floor(Math.random() * COLORS.length)
	const randomColor = COLORS[randomIndex]
	return randomColor
}
