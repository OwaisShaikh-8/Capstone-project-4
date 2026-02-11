import React, { useEffect } from "react";
import Leftsidebar from "./Components/Leftsidebar.jsx";
import { Outlet } from "react-router-dom";
import Rightsidebar from "./Components/Rightsidebar.jsx";
import { useSelector } from "react-redux";
import useOtherUsers from "../../hooks/useOtherUser.js";
import useGetPosts from "../../hooks/useGetPosts.js";
import { useNavigate } from "react-router-dom"; 

const Userlayout = () => {
  const { user, otherusers } = useSelector((store) => store.user);
const navigate = useNavigate();
useEffect(() => {
  if (!user) {
    navigate("/login"); 
  }
},[] )

  useOtherUsers(user?._id);
  useGetPosts(user?._id);
  return (
    <div
      className="max-h-screen h-[100vh] flex justify-between  relative text-white bg-[#0F0715]"
    
    >
      <Leftsidebar />
      <main className="flex-1 p-5 max-h-screen h-[100%] overflow-y-auto hide-scrollbar">
        <Outlet/>
      </main>
      <Rightsidebar  otherUsers={otherusers} />
    </div>
  );
};

export default Userlayout;
