import { Router } from "express";
const router = Router();

import { getAllUser, findUsers } from "../controllers/usercontroller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

router.get("/list", authMiddleware, getAllUser)
router.get("/search", authMiddleware, findUsers);


export default router;


