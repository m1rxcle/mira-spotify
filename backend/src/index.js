import dotenv from "dotenv"
import express from "express"

import cookieParser from "cookie-parser"
import cors from "cors"
import fileUpload from "express-fileupload"
import path from "path"
import { connectDB } from "./lib/db.js"

import passport from "./config/passport.js"
import adminRoutes from "./routes/admin.route.js"
import albumRoutes from "./routes/album.route.js"
import authRoutes from "./routes/auth.route.js"
import searchRoutes from "./routes/search.route.js"
import songRoutes from "./routes/song.route.js"
import statsRoutes from "./routes/stats.route.js"
import userRoutes from "./routes/user.route.js"

dotenv.config()

const app = express()
const __dirname = path.resolve()
const port = process.env.PORT

app.use(cookieParser())
app.use(passport.initialize())

const allowedOrigins = ["http://localhost:3000", "https://react-spotify-front.vercel.app"]

app.use(
	cors({
		origin: allowedOrigins,
		credentials: true,
	}),
)

app.use(express.json()) // to parse req.body as JSON
/* app.use(clerkMiddleware()) // this will add req.auth to check authentication */

app.use(async (req, res, next) => {
	try {
		await connectDB()
		next()
	} catch (error) {
		res.status(503).json({
			message: "Database connection failed",
		})
	}
})

app.use(
	fileUpload({
		useTempFiles: true,
		tempFileDir: path.join(__dirname, "tmp"),
		createParentPath: true,
		limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB limit
	}),
)

app.use("/api/users", userRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/songs", songRoutes)
app.use("/api/albums", albumRoutes)
app.use("/api/stats", statsRoutes)
app.use("/api/search", searchRoutes)

// Global error handler
app.use((err, req, res, next) => {
	res.status(500).json({ message: "Internal Server Error", error: process.env.NODE_ENV === "production" ? "Internal Server Error" : err.message })
})

app.listen(port, () => {
	console.log(`Server running on port ${port}`)
	connectDB()
})
