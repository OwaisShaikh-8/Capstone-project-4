import React from 'react';
import Avatar from "react-avatar";
import { FaRegComment } from "react-icons/fa";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { CiBookmark } from "react-icons/ci";
import axios from "axios";
import { POST_API_ENDPOINT } from '../../../utils/constant.js';
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { getRefresh } from '../../../redux/postSlice.js';
import {timeSince} from "../../../utils/constant.js";
import { MessageCircle, Heart, Bookmark, Trash2 } from "lucide-react";

const Post= ({ post }) => {
    const { user } = useSelector(store => store.user); 
     
    const dispatch = useDispatch();
    const likeOrDislikeHandler = async (id) => {
        try {
            const res = await axios.put(`${POST_API_ENDPOINT}/like/${id}`, { id: user?._id }, {
                withCredentials: true
            })
            console.log(res);
            dispatch(getRefresh());
            toast.success(res.data.message);

        } catch (error) {
            toast.success(error.response.data.message);
            console.log(error);
        }
    }
    const deleteTweetHandler = async (id) => {
        try {
            axios.defaults.withCredentials = true;
            const res = await axios.delete(`${POST_API_ENDPOINT}/delete/${id}`);
            console.log(res);
            dispatch(getRefresh());
            toast.success(res.data.message);
        } catch (error) {
            toast.success(error.response.data.message);
            console.log(error);
        }
    }
    return (
        <div className=' rounded-2xl bg-[#1a1a1a] hover:bg-[#1f1f1f] transition-all duration-300'>
    <div className='p-4 md:p-6'>
        <div className='flex space-x-3 md:space-x-4'>
            <Avatar 
                src="https://pbs.twimg.com/profile_images/1703261403237502976/W0SFbJVS_400x400.jpg" 
                size="48" 
                round={true}
                className="border-2 border-[#8C52FF]/30 shadow-lg"
            />
            <div className='flex-1 min-w-0'>
                <div className='flex items-center flex-wrap gap-1 mb-2'>
                    <h1 className='font-bold text-white text-base md:text-lg'>{post?.userDetails[0]?.name}</h1>
                    <p className='text-gray-400 text-sm ml-1 md:ml-2'>{`@${post?.userDetails[0]?.username}`}</p>
                    <span className='text-gray-500 mx-1'>•</span>
                    <p className='text-gray-400 text-sm'>{timeSince(post?.createdAt)}</p>
                </div>
                <div className='mb-4'>
                    <p className='text-gray-200 text-base leading-relaxed'>{post?.description}</p>
                </div>
                <div className='flex items-center justify-between max-w-md'>
                    <div className='flex items-center space-x-2 group'>
                        <div className='p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-full cursor-pointer transition-all duration-300 group-hover:scale-110'>
                            <MessageCircle size={18} />
                        </div>
                        <p className='text-gray-400 text-sm'>0</p>
                    </div>
                    <div className='flex items-center space-x-2 group'>
                        <div onClick={() => likeOrDislikeHandler(post?._id)} className='p-2 text-gray-400 hover:text-pink-500 hover:bg-pink-500/10 rounded-full cursor-pointer transition-all duration-300 group-hover:scale-110'>
                            <Heart size={18} />
                        </div>
                        <p className='text-gray-400 text-sm'>{post?.like?.length}</p>
                    </div>
                    <div className='flex items-center space-x-2 group'>
                        <div className='p-2 text-gray-400 hover:text-yellow-500 hover:bg-yellow-500/10 rounded-full cursor-pointer transition-all duration-300 group-hover:scale-110'>
                            <Bookmark size={18} />
                        </div>
                        <p className='text-gray-400 text-sm'>0</p>
                    </div>
                    {
                        user?._id === post?.userId && (
                            <div className='flex items-center space-x-2 group'>
                                <div onClick={() => deleteTweetHandler(post?._id)} className='p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-full cursor-pointer transition-all duration-300 group-hover:scale-110'>
                                    <Trash2 size={18} />
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    </div>
</div>
    )
}

export default Post