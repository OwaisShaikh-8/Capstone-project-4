import React from "react";
import { useSelector } from "react-redux";
import CreatePost from "./Createpost.jsx";
import Post from "./Post.jsx";

const Feed = () => {
  const { posts } = useSelector((store) => store.post);
  console.log("Posts in Feed:", posts); // Debugging line
  return (
    <div className="w-full  overflow-y-scroll  flex flex-col gap-5">
      <CreatePost />

      {/* Check if posts exist */}
      {posts?.length > 0 ? (
        posts.map((post) => <Post key={post._id} post={post} />)
      ) : (
        <p className="text-center text-gray-500 mt-4">
          No posts available yet.
        </p>
      )}
    </div>
  );
};

export default Feed;
