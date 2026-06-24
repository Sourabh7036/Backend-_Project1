import { Routes, Route } from "react-router-dom";
import { Post } from "../pages/Post.jsx";
import { PostCreate } from "../pages/PostCreate.jsx";

export const Approutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Post />} />
      <Route path="/create" element={<PostCreate />} />
    </Routes>
  );
};
