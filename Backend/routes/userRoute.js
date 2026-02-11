import express from "express"
import { bookMarks, follow, getMyProfile, getOtherUsers, Login, Logout, Register, unfollow } from "../controllers/userController.js";
import isAuthenticated from "../config/auth.js";

const router = express.Router();

router.post("/register",Register)
router.post("/login",Login)
router.get("/logout",Logout)
router.put("/bookmarks/:id" ,isAuthenticated, bookMarks)
router.get("/profile/:id" ,isAuthenticated, getMyProfile)
router.get("/otherusers/:id", isAuthenticated ,getOtherUsers)
router.post("/follow/:id", isAuthenticated ,follow)
router.post("/unfollow/:id", isAuthenticated ,unfollow)
export default router;