import { User } from "../models/userSchema.js"
import bcryptjs from "bcryptjs"
import { generateToken } from "../config/generateToken.js";
import { Post } from "../models/postSchema.js";
import { response } from "express";
export const Register = async (req, res) => {
  try {
    const { name, username, email, password, confirmPassword } = req.body;

    if (!name || !username || !email || !password || !confirmPassword) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Password and confirm password do not match",
        success: false,
      });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.status(409).json({
        message: "User already exists",
        success: false,
      });
    }

    const hashedPassword = await bcryptjs.hash(password, 16);

    const newUser = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Account created successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server error during registration",
      success: false,
    });
  }
};

export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User does not exist",
        success: false,
      });
    }

    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Incorrect email or password",
        success: false,
      });
    }

    const token = generateToken(user._id);

    return res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json({
        message: `Welcome back, ${user.name}`,
        user,
        success: true,
      });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server error during login",
      success: false,
    });
  }
};



export const Logout = async (req, res) => {
    return res.cookie("token", "", { expiresIn: new Date(Date.now()) }).json({
        message: "user logout successfully",
        success: true
    })


}

export const bookMarks = async(req,res) => {
  
  try {
    const loggedInUserId = req.body.id;
    const postId = req.params.id;
    const user = await User.findById(loggedInUserId);
    if (user.bookmarks.includes(postId)) {
      // dislike
      await User.findByIdAndUpdate(loggedInUserId ,{$pull:{bookmarks:postId}})  
      return res.status(200).json({
        message:"Remove from bookmarks",
        success:true
      })
    }
    else{
         await User.findByIdAndUpdate(loggedInUserId ,{$push:{bookmarks:postId}})  
      return res.status(200).json({
        message:"Add into bookmarks",
        success:true
      })
      }

  } catch (error) {
    console.log(error);
    
  }
}

export const getMyProfile = async(req,res) =>{
    try {
        const id = req.params.id
        const user = await User.findById(id).select('-password');
        return res.status(200).json({
            user,
            
        })
    } catch (error) {
        console.log(error);
        
    }   
}


export const getOtherUsers = async(req,res) =>{
    try {
        const {id} = req.params;
        const otherUsers = await User.find({_id:{$ne:id}}).select("-password")
        if (!otherUsers) {
            return res.status(401).json({
                message:"currently do not have any users",
                success:false
            })           
        }
        return res.status(200).json({
            otherUsers,
            success:true
        })
    }
     catch (error) {
        console.log(error);
        
    }   
}

export const follow  = async(req,res)=>{
    try {
        const loggedInUserId = req.body.id;
        const userId = req.params.id;
        const loggedInUser = await User.findById(loggedInUserId)
        const user = await User.findById(userId)

        if (!user.followers.includes(loggedInUserId)) {
            await user.updateOne({$push:{followers:loggedInUserId}});
            await loggedInUser.updateOne({$push:{following:userId}})
        }
        else{
            return res.status(400).json({
                message:`User already followed to ${user.name}`
            })
        }
        return res.status(200).json({
            message:`${loggedInUser.name} just followed to ${user.name}`
        })
    } catch (error) {
        console.log(error);
        
    }
}

export const unfollow  = async(req,res)=>{
    try {
        const loggedInUserId = req.body.id;
        const userId = req.params.id;
        const loggedInUser = await User.findById(loggedInUserId)
        const user = await User.findById(userId)

        if (loggedInUser.following.includes(userId)) {
            await user.updateOne({$pull:{followers:loggedInUserId}});
            await loggedInUser.updateOne({$pull:{following:userId}});
        }
        else{
            return res.status(400).json({
                message:"User has not followed yet"
            })
        }
        return res.status(200).json({
            message:`${loggedInUser.name} unfollow to ${user.name}`
        })
    } catch (error) {
        console.log(error);
        
    }
}