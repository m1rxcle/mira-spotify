import dotenv from "dotenv"

import { Router } from "express"
import passport from "../config/passport.js"
import { gitHubAuthCallback, googleAuthCallback, login, logout, refresh, register } from "../controllers/auth.controller.js"
dotenv.config()

const router = Router()

router.post("/register", register)
router.post("/login", login)
router.get("/refresh", refresh)
router.get("/logout", logout)

router.get(
	"/google",
	passport.authenticate("google", {
		scope: ["profile", "email"],
	}),
)

router.get(
	"/google/callback",
	passport.authenticate("google", {
		session: false,
		failureRedirect: process.env.NODE_ENV === "production" ? `${process.env.CLIENT_URL}/login` : `${process.env.CLIENT_DEV_URL}/login`,
	}),
	googleAuthCallback,
)

router.get(
	"/github",
	passport.authenticate("github", {
		scope: ["user:email"],
	}),
)

router.get(
	"/github/callback",
	passport.authenticate("github", {
		session: false,
		failureRedirect: process.env.NODE_ENV === "production" ? `${process.env.CLIENT_URL}/login` : `${process.env.CLIENT_DEV_URL}/login`,
	}),
	gitHubAuthCallback,
)

router.get("/health", (req, res) => {
	res.status(200).json({
		success: true,
		message: "Auth router is working",
	})
})

export default router
