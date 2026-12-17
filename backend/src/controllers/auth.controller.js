import argon from "argon2"
import dotenv from "dotenv"
import jwt from "jsonwebtoken"
import { User } from "../models/user.model.js"
import { ms } from "../utils/ms.util.js"

dotenv.config()

export const register = async (req, res) => {
	try {
		const { firstName, lastName, email, password } = req.body

		const existUser = await User.findOne({ email })

		if (existUser) {
			return res.status(400).json({ success: false, message: "User already exists" })
		}

		const user = await User.create({
			fullName: `${firstName} ${lastName}`,
			email,
			password: await argon.hash(password),
			providers: [],
		})

		const { accessToken } = auth(res, user._id)

		res.status(200).json({
			success: true,
			message: "User registered successfully",
			accessToken,
		})
	} catch (error) {
		console.log("Error in [AUTH] register ", error)
		res.status(500).json({ success: false, message: "Internal Server Error" })
	}
}

export const login = async (req, res) => {
	try {
		const { email, password } = req.body

		const user = await User.findOne({ email })

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" })
		}

		if (!user.password) {
			return res.status(400).json({
				success: false,
				message: "This account does not have a password",
			})
		}

		const isPasswordValid = await argon.verify(user.password, password)

		if (!isPasswordValid) {
			return res.status(404).json({ success: false, message: "User not found" })
		}
		const { accessToken } = auth(res, user._id)

		res.status(200).json({ success: true, message: "User logged in successfully", user, accessToken })
	} catch (error) {
		console.log("Error in [AUTH] login ", error)
		res.status(500).json({ success: false, message: "Internal Server Error" })
	}
}

export const logout = async (req, res) => {
	try {
		res.clearCookie("refreshToken", {
			httpOnly: true,
			domain: process.env.NODE_ENV === "production" ? process.env.COOKIE_DOMAIN : process.env.COOKIE_DEV_DOMAIN,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
		})

		res.status(200).json({ success: true, message: "User logged out successfully" })
	} catch (error) {
		console.log("Error in [AUTH] logout ", error)
		res.status(500).json({ success: false, message: "Internal Server Error" })
	}
}

export const refresh = async (req, res) => {
	const refreshToken = req.cookies["refreshToken"]

	if (!refreshToken) {
		return res.status(404).json({ message: "Refresh token not found" })
	}

	const payload = jwt.verify(refreshToken, process.env.JWT_SECRET)

	if (payload) {
		const user = await User.findById(payload.id)

		if (!user) {
			return res.status(404).json({ message: "User not found" })
		}

		const { accessToken } = auth(res, user._id)

		res.status(200).json({ accessToken })
	}
}

function auth(res, id) {
	const { accessToken, refreshToken } = generateTokens(id)
	const expiresMs = ms(process.env.JWT_REFRESH_TOKEN_TTL)
	const expiresDate = new Date(Date.now() + expiresMs)

	setCookies(res, refreshToken, expiresDate)

	return { accessToken }
}

function generateTokens(id) {
	const payload = { id }

	const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
		expiresIn: process.env.JWT_ACCESS_TOKEN_TTL,
		algorithm: "HS256",
	})

	const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, {
		expiresIn: process.env.JWT_REFRESH_TOKEN_TTL,
		algorithm: "HS256",
	})

	return { accessToken, refreshToken }
}

function setCookies(res, value, expires) {
	res.cookie("refreshToken", value, {
		httpOnly: true,
		expires,
		secure: process.env.NODE_ENV === "production",
		sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
	})
}

export const googleAuthCallback = async (req, res) => {
	try {
		const profile = req.user
		const googleId = profile.id
		const email = profile.emails?.[0]?.value?.toLowerCase().trim()
		const emailVerified = profile._json?.email_verified === true

		if (!email || !emailVerified) {
			return res.redirect(`${process.env.CLIENT_URL}/login?error=google_email_not_verified`)
		}

		let user = await User.findOne({
			providers: {
				$elemMatch: {
					name: "google",
					providerId: googleId,
				},
			},
		})

		if (!user) {
			user = await User.findOne({ email })

			if (user) {
				user.providers.push({ name: "google", providerId: googleId })
				await user.save()
			} else {
				user = await User.create({
					fullName: profile.displayName || email.split("@")[0],
					email,
					imageUrl: profile.photos?.[0]?.value || null,
					password: null,
					providers: [{ name: "google", providerId: googleId }],
				})
			}
		}

		auth(res, user._id)

		return res.redirect(`${process.env.CLIENT_URL}/auth/callback`)
	} catch (error) {
		console.error("Error in [AUTH] google callback:", error)

		return res.redirect(`${process.env.CLIENT_URL}/login?error=google_auth_failed`)
	}
}

export const gitHubAuthCallback = async (req, res) => {
	try {
		const profile = req.user

		const githubId = profile.id

		const githubEmail = profile.emails?.find((email) => email.primary && email.verified)

		const email = githubEmail?.email?.toLowerCase().trim()

		if (!email) {
			return res.redirect(`${process.env.CLIENT_URL}/login?error=github_email_not_verified`)
		}

		let user = await User.findOne({
			providers: {
				$elemMatch: {
					name: "github",
					providerId: githubId,
				},
			},
		})

		if (!user) {
			user = await User.findOne({ email })

			if (user) {
				user.providers.push({ name: "github", providerId: githubId })

				await user.save()
			} else {
				user = await User.create({
					fullName: profile.displayName || profile.username || email.split("@")[0],
					email,
					imageUrl: profile.photos?.[0]?.value || null,
					password: null,
					providers: [{ name: "github", providerId: githubId }],
				})
			}
		}

		auth(res, user._id)

		return res.redirect(`${process.env.CLIENT_URL}/auth/callback`)
	} catch (error) {
		console.error("Error in [AUTH] GitHub callback:", error)
		return res.redirect(`${process.env.CLIENT_URL}/login?error=github_auth_failed`)
	}
}
