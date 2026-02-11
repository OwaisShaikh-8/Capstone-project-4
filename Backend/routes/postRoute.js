import express from "express"
import { createPost, deletePost, getAllPosts, getFollowingTweets, likeOrDislike } from "../controllers/postController.js";
import  isAuthenticated  from "../config/auth.js";

const router = express.Router();

router.post("/create",isAuthenticated ,createPost)
router.delete("/delete/:id" ,isAuthenticated ,deletePost)
router.put("/like/:id",isAuthenticated ,likeOrDislike)
router.get("/allposts/:id",isAuthenticated , getAllPosts)
router.get("/followingposts/:id",isAuthenticated , getFollowingTweets)

export default router;