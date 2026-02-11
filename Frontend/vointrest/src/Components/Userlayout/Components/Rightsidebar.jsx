import React from "react";
import { CiSearch } from "react-icons/ci";
import Avatar from "react-avatar";
import { Link } from "react-router-dom";
import img from "../../../../src/assets/add.png"
import {User} from "lucide-react"

const Rightsidebar = ({ otherUsers }) => {
  // console.log(otherUsers, "right sidebar");

  return (
    <div className="w-[25%] hidden max-h-screen h-[100%] text-white md:flex flex-col  justify-between bg-[#111111]/60 p-5 gap-3">
      {/* 🔍 Search Bar */}
      <div
        className="flex items-center p-3 bg-[#1a1a1a]/70 rounded-2xl 
                    transition"
      >
        <CiSearch size="20px" className="text-gray-400" />
        <input
          type="text"
          className="bg-transparent outline-none px-2 w-full text-gray-200 placeholder-gray-500"
          placeholder="Search"
        />
      </div>
      
      <div className="text-white h-fit rounded-2xl   bg-[#1a1a1a]/70">
        <img src={img} className="h-full w-full object-cover rounded-2xl" alt="" />
      </div>

      {/* 🧑‍🤝‍🧑 Who to Follow */}
      <h1 className="font-bold text-lg text-[#8C52FF] ">
          Who to follow
        </h1>
      <div
        className="p-5 bg-[#1a1a1a]/70   
                   rounded-2xl overflow-scroll  scroll "
      >
        

        {otherUsers?.length > 0 ? (
          otherUsers.map((user) => (
            <div
              key={user?._id}
              className="flex items-center justify-between my-3 hover:bg-[#8C52FF]/10 
                         transition-all p-2 rounded-xl"
            >
              {/* Left Side: Avatar + Info */}
              <div className="flex items-center">
                <Avatar
                  src={
                    user?.avatar ||
                    "https://pbs.twimg.com/profile_images/1703261403237502976/W0SFbJVS_400x400.jpg"
                  }
                  size="40"
                  round={true}
                />
                <div className="ml-3">
                  <h1 className="font-semibold text-sm">{user?.name}</h1>
                  <p className="text-xs text-gray-400">@{user?.username}</p>
                </div>
              </div>

              {/* Right Side: Button */}
              <Link to={`/home/profile/${user?._id}`}>
                <button
                  className="p-1  text-sm bg-[#8C52FF] hover:bg-[#7b45e3] 
                             transition rounded-full font-semibold"
                >
                 <User size={18}/>
                </button>
              </Link>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-sm mt-4">No suggestions available.</p>
        )}
      </div>
    </div>
  );
};

export default Rightsidebar;
