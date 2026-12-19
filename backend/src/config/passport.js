import "dotenv/config"
import passport from "passport"
import { Strategy as GitHubStrategy } from "passport-github2"
import { Strategy as GoogleStrategy } from "passport-google-oauth20"

const isProduction = process.env.VERCEL_ENV === "production"

const oauthBaseURL = isProduction ? process.env.OAUTH_CALLBACK : process.env.OAUTH_DEV_CALLBACK

passport.use(
	new GoogleStrategy(
		{
			clientID: process.env.GOOGLE_CLIENT_ID,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET,
			callbackURL: `${oauthBaseURL}/google/callback`,

			scope: ["profile", "email"],
		},

		async (accessToken, refreshToken, profile, done) => {
			try {
				return done(null, profile)
			} catch (error) {
				console.error("Google strategy error:", error)
				return done(error, null)
			}
		},
	),
)

passport.use(
	new GitHubStrategy(
		{
			clientID: process.env.GITHUB_CLIENT_ID,
			clientSecret: process.env.GITHUB_CLIENT_SECRET,
			callbackURL: `${oauthBaseURL}/github/callback`,
		},
		async (accessToken, refreshToken, profile, done) => {
			try {
				const response = await fetch("https://api.github.com/user/emails", {
					headers: {
						Authorization: `Bearer ${accessToken}`,
						Accept: "application/vnd.github+json",
					},
				})

				if (!response.ok) {
					throw new Error("Failed to fetch GitHub emails")
				}

				profile.emails = await response.json()

				done(null, profile)
			} catch (error) {
				done(error, null)
			}
		},
	),
)

export default passport
