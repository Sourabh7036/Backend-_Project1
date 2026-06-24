import Post from "../models/posts.js";

const getPostController = async (req, res) => {
  const posts = await Post.find();

  res.status(200).json({
    message: "Get posts successfully",
    posts,
  });
};

export default getPostController;
