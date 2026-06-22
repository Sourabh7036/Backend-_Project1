import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    image: String,
    caption: String,
  },
  {
    timestamps: true,
  },
);

const Post = mongoose.model("Post", postSchema);

export default Post;
