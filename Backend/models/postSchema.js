import mongoose from "mongoose"

const commentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);



const postSchema = new mongoose.Schema({

    description: {
        type: String,
        required: true,
    }
    ,
    like: {
        type:Array,
        default:[]        
    }
    ,
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"

    },
    userDetails:{
        type:Array,
        default:[]
    }
    ,
    comments:{
        type:[commentSchema],
        default:[]
    }


},{timestamps:true})

export const Post = mongoose.model("Post" ,postSchema)