import dotenv from "dotenv";
dotenv.config();
import OpenAI from "openai";
import containsBlockedWord from "../config/description-check.js";
import { Post } from "../models/postSchema.js";
import { User } from "../models/userSchema.js";




export const createPost = async (req, res) => {
  try {
    const { description, id } = req.body;

    if (!description || !id) {
      return res.status(401).json({
        message: "Fields are required",
        success: false,
      });
    }

    // 🚫 Check blocked words
    const hasBlockedWord = await containsBlockedWord(description);

    if (hasBlockedWord) {
      return res.status(400).json({
        message: "Post contains restricted content",
        success: false,
      });
    }

    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    const newPost = await Post.create({
      description,
      userId: id,
      userDetails: user,
    });

    console.log("✅ Post created successfully");

    return res.status(201).json({
      message: "Post created successfully",
      success: true,
      post: newPost,
    });

  } catch (error) {
    console.error("💥 Error creating post:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};


export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await Post.findByIdAndDelete(id);
    return res.status(200).json({
      message: "Post Deleted successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error deleting post",
      success: false,
    });
  }
};

export const likeOrDislike = async (req, res) => {
  try {
    const loggedInUserId = req.body.id;
    const postId = req.params.id;
    const post = await Post.findById(postId);
    
    if (!post) {
      return res.status(404).json({
        message: "Post not found",
        success: false,
      });
    }

    if (post.like.includes(loggedInUserId)) {
      // dislike
      await Post.findByIdAndUpdate(postId, { $pull: { like: loggedInUserId } });
      return res.status(200).json({
        message: "User dislike your post",
        success: true,
      });
    } else {
      // like
      await Post.findByIdAndUpdate(postId, { $push: { like: loggedInUserId } });
      return res.status(200).json({
        message: "User like your post",
        success: true,
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error processing like/dislike",
      success: false,
    });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const id = req.params.id;
    const loggedInUser = await User.findById(id);
    
    if (!loggedInUser) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    const loggedInUserPosts = await Post.find({ userId: id });
    const followingUserPost = await Promise.all(
      loggedInUser.following.map((otherUsersId) => {
        return Post.find({ userId: otherUsersId });
      })
    );
    
    return res.status(200).json({
      posts: loggedInUserPosts.concat(...followingUserPost),
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error fetching posts",
      success: false,
    });
  }
};

export const getFollowingTweets = async (req, res) => {
  try {
    const id = req.params.id;
    const loggedInUser = await User.findById(id);
    
    if (!loggedInUser) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    const followingUserPost = await Promise.all(
      loggedInUser.following.map((otherUsersId) => {
        return Post.find({ userId: otherUsersId });
      })
    );
    
    return res.status(200).json({
      posts: [].concat(...followingUserPost),
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error fetching following posts",
      success: false,
    });
  }
};

export const getProfilePosts = async (req, res) => {
  try {
    const id = req.params.id;
    const profilePosts = await Post.find({ userId: id });
    
    return res.status(200).json({
      posts: profilePosts,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error fetching profile posts",
      success: false,
    });
  }
};

export const comments = async (req, res) => {
  try {
    const { postId, userId, text } = req.body;

    if (!postId || !userId || !text) {
      return res.status(400).json({ 
        message: "Missing required fields",
        success: false,
      });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ 
        message: "Post not found",
        success: false,
      });
    }

    const newComment = {
      userId,
      text,
    };

    post.comments.push(newComment);
    await post.save();

    res.status(200).json({
      message: "Comment added successfully",
      comments: post.comments,
      success: true,
    });
  } catch (error) {
    console.error("Error adding comment:", error);
    res.status(500).json({ 
      message: "Internal server error",
      success: false,
    });
  }
};