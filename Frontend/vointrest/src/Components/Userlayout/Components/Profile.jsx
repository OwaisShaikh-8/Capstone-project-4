import React from "react";
import { IoMdArrowBack } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import Avatar from "react-avatar";
import useGetProfile from "../../../hooks/useGetProfile.js";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { USER_API_ENDPOINT } from "../../../utils/constant.js";
import toast from "react-hot-toast";
import { getRefresh } from "../../../redux/postSlice.js";
import { followingUpdate } from "../../../redux/userSlice.js";

const Profile = () => {
  const { user, profile } = useSelector((store) => store.user);
  const { id } = useParams();
  useGetProfile(id);
  const dispatch = useDispatch();

  const followAndUnfollowHandler = async () => {
    if (user.following?.includes(profile?._id)) {
      try {
        const res = await axios.post(
          `${USER_API_ENDPOINT}/unfollow/${id}`,
          { id: user?._id },
          { withCredentials: true }
        );
        console.log(res);
        toast.success(res.data.message);
        dispatch(followingUpdate(id));
        dispatch(getRefresh());
      } catch (error) {
        console.log(error.response?.data?.message);
      }
    } else {
      try {
        const res = await axios.post(
          `${USER_API_ENDPOINT}/follow/${id}`,
          { id: user?._id },
          { withCredentials: true }
        );
        console.log(res);
        toast.success(res.data.message);
        dispatch(followingUpdate(id));
        dispatch(getRefresh());
      } catch (error) {
        toast.error(error.response?.data?.message);
        console.log(error);
      }
    }
  }; 

  return (
    <div
      className="flex-1 border-x border-[#8C52FF]/20 rounded-2xl bg-[#111111]/50 
                 text-white backdrop-blur-md shadow-md overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center py-4 px-4 border-b border-[#8C52FF]/20">
        <Link
          to="/home"
          className="p-2 rounded-full hover:bg-[#8C52FF]/20 transition-all"
        >
          <IoMdArrowBack size="24px" />
        </Link>
        <div className="ml-3">
          <h1 className="font-bold text-lg">{profile?.name || "Profile"}</h1>
          <p className="text-gray-400 text-sm">10 posts</p>
        </div>
      </div>

      {/* Banner */}
      <div className="relative">
        <img
          src="https://pbs.twimg.com/profile_banners/1581707412922200067/1693248932/1080x360"
          alt="banner"
          className="w-full h-48 object-cover"
        />

        {/* Avatar */}
        <div className="absolute left-6 -bottom-16 border-4 border-[#111111] rounded-full shadow-lg">
          <Avatar
            src="https://pbs.twimg.com/profile_images/1703261403237502976/W0SFbJVS_400x400.jpg"
            size="120"
            round={true}
          />
        </div>
      </div>

      {/* Info Section */}
      <div className="mt-20 px-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#8C52FF] to-[#F5F5F5] bg-clip-text text-transparent">
              {profile?.name}
            </h1>
            <p className="text-gray-400">@{profile?.username}</p>
          </div>

          {profile?._id === user?._id ? (
            <button
              className="px-4 py-1 border border-[#8C52FF]/40 text-[#8C52FF] rounded-full 
                         hover:bg-[#8C52FF]/20 transition-all"
            >
              Edit Profile
            </button>
          ) : (
            <button
              onClick={followAndUnfollowHandler}
              className="px-4 py-1 bg-[#8C52FF] rounded-full font-semibold hover:bg-[#7b45e3] transition-all"
            >
              {user.following?.includes(profile?._id) ? "Unfollow" : "Follow"}
            </button>
          )}
        </div>

        {/* Bio */}
        <div className="mt-4 text-sm text-gray-300 leading-relaxed">
          🌐 Exploring the web's endless possibilities with MERN Stack 🚀 | Problem solver by day,
          coder by night 🌙 | Coffee lover ☕ | Join me on this coding journey!
        </div>

        {/* Stats */}
        <div className="flex space-x-6 mt-4 text-gray-400 text-sm">
          <p>
            <span className="text-white font-semibold">
              {profile?.following?.length || 0}
            </span>{" "}
            Following
          </p>
          <p>
            <span className="text-white font-semibold">
              {profile?.followers?.length || 0}
            </span>{" "}
            Followers
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
