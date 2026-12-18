import { Router } from "express"
import { getSong } from "../controllers/search.controller.js"
import { protectRoute } from "../middleware/auth.middleware.js"

const router = Router()
router.use(protectRoute)

router.post("/", getSong)

export default router
