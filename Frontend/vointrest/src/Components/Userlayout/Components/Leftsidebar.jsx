import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Home,
  Hash,
  Bell,
  User,
  Bookmark,
  LogOut,
  PencilLine,
} from "lucide-react";
import {
  getUser,
  getMyProfile,
  getOtherUsers,
} from "../../../redux/userSlice.js";
import { USER_API_ENDPOINT } from "../../../utils/constant.js";

const Leftsidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.user);

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_ENDPOINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(getUser(null));
        dispatch(getMyProfile(null));
        dispatch(getOtherUsers(null));
        navigate("/login");
        toast.success(res.data.message);
        
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div
      className="w-[20%] max-h-screen  bg-[#111111]/60   p-5  flex flex-col justify-between text-white "
    >
      {/* LOGO */}
      <div>
        <div className="text-3xl font-extrabold text-[#8C52FF] tracking-wide mb-8 text-center">
          Vointrest
        </div>

        {/* NAV LINKS */}
        <nav className="space-y-2">
          <Link
            to="/home"
            className="flex items-center px-4 py-3 rounded-xl transition-all duration-300
                       hover:bg-[#8C52FF]/20 hover:scale-[1.03]"
          >
            <Home size={22} />
            <span className="ml-3 text-lg font-semibold">Home</span>
          </Link>

      


          <Link
            to={`/home/profile/${user?._id}`}
            className="flex items-center px-4 py-3 rounded-xl transition-all duration-300
                       hover:bg-[#8C52FF]/20 hover:scale-[1.03]"
          >
            <User size={22} />
            <span className="ml-3 text-lg font-semibold">Profile</span>
          </Link>


          <div
            onClick={logoutHandler}
            className="flex items-center px-4 py-3 rounded-xl transition-all duration-300
                       hover:bg-red-500/20 hover:scale-[1.03] cursor-pointer"
          >
            <LogOut size={22} />
            <span className="ml-3 text-lg font-semibold">Logout</span>
          </div>
        </nav>
      </div>

      {/* POST BUTTON */}
      <button
        className="mt-6 px-5 py-3 bg-[#8C52FF] text-white rounded-full font-bold flex items-center 
                   justify-center transition-all duration-300 hover:bg-[#7b45e3] hover:scale-[1.03]"
      >
        <PencilLine size={20} className="mr-2" />
        Post
      </button>
    </div>
  );
};

export default Leftsidebar;
