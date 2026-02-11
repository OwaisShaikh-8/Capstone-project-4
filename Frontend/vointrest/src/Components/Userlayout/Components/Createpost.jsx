import React, { useState } from 'react';
import Avatar from "react-avatar";
import { CiImageOn } from "react-icons/ci";
import axios from "axios";
import { POST_API_ENDPOINT } from "../../../utils/constant.js";
import toast from "react-hot-toast"
import { useSelector, useDispatch } from "react-redux";
import { getIsActive, getRefresh } from '../../../redux/postSlice.js';
import {  CiFaceSmile, CiLocationOn } from "react-icons/ci";
const CreatePost = () => {
    const [description, setDescription] = useState("");
    const { user } = useSelector(store => store.user);
    const {isActive} = useSelector(store=>store.post);
    const dispatch = useDispatch();

    const submitHandler = async () => {

        try {
            const res = await axios.post(`${POST_API_ENDPOINT}/create`, { description, id: user?._id }, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true
            });
            dispatch(getRefresh());
            if (res.data.success) {
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error.response.data.message);
            console.log(error);
        }
        setDescription("");
    }

    const forYouHandler = () => {
         dispatch(getIsActive(true));
    }
    const followingHandler = () => {
        
        dispatch(getIsActive(false));
    }

    return (
        <div className="w-full min-h-[40%]  bg-[#111111]/60  rounded-2xl shadow-lg  overflow-hidden">
  {/* Tab Navigation */}
  <div className="flex border-b border-gray-700">
    <button
      onClick={forYouHandler}
      className={`flex-1 py-4 px-6 text-center transition-all duration-300 ${
        isActive 
          ? "border-b-2 border-[#8C52FF] text-[#8C52FF] bg-[#8C52FF]/10 font-semibold" 
          : "text-gray-400 hover:text-white hover:bg-[#8C52FF]/5 border-b-2 border-transparent"
      }`}
    >
      <span className="text-sm font-medium md:text-base">For you</span>
    </button>
    <button
      onClick={followingHandler}
      className={`flex-1 py-4 px-6 text-center transition-all duration-300 ${
        !isActive 
          ? "border-b-2 border-[#8C52FF] text-[#8C52FF] bg-[#8C52FF]/10 font-semibold" 
          : "text-gray-400 hover:text-white hover:bg-[#8C52FF]/5 border-b-2 border-transparent"
      }`}
    >
      <span className="text-sm font-medium md:text-base">Following</span>
    </button>
    
  </div>

  {/* Create Post Section */}
  <div className="p-4 md:p-6">
    <div className="flex space-x-4">
      {/* Avatar */}
      <div className="flex-shrink-0">
        <Avatar 
          src="https://pbs.twimg.com/profile_images/1703261403237502976/W0SFbJVS_400x400.jpg" 
          size="48" 
          round={true}
          className="border-2 border-[#8C52FF]/30 shadow-lg"
        />
      </div>
      
      {/* Input Area */}
      <div className="flex-1 min-w-0">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full min-h-[120px] resize-none outline-none text-white placeholder-gray-500 
                     text-lg bg-transparent border-none focus:ring-0"
          placeholder="What's happening?!"
          rows="3"
        />
        
        {/* Action Bar */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-700">
          {/* Icons */}
          {/* <div className="flex items-center space-x-3">
            <button className="p-2 text-[#8C52FF] rounded-full hover:bg-[#8C52FF]/20 transition-colors duration-300">
              <CiImageOn size="22px" />
            </button>
            <button className="p-2 text-[#8C52FF] rounded-full hover:bg-[#8C52FF]/20 transition-colors duration-300">
              <CiFaceSmile size="22px" />
            </button>
            <button className="p-2 text-[#8C52FF] rounded-full hover:bg-[#8C52FF]/20 transition-colors duration-300">
              <CiLocationOn size="22px" />
            </button>
          </div> */}
          
          {/* Character Counter (Optional) */}
          <div className="text-sm text-gray-500 mr-3">
            {description.length}/280
          </div>
          
          {/* Post Button */}
          <button
            onClick={submitHandler}
            disabled={!description.trim()}
            className={`px-6 py-2 text-white font-semibold rounded-full transition-all duration-300 ${
              description.trim() 
                ? "bg-[#8C52FF] hover:bg-[#7b45e3] shadow-lg shadow-[#8C52FF]/25 hover:shadow-xl hover:shadow-[#8C52FF]/30 transform hover:-translate-y-0.5" 
                : "bg-gray-600 cursor-not-allowed opacity-50"
            }`}
          >
            <span className="text-sm md:text-base">Post</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
    )
}

export default CreatePost