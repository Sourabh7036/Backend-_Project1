import Post from "../models/posts.js";
import imagekit from "../services/cloudServices.js";

const createPostController = async (req, res) => {
  const { caption } = req.body;
  if (!req.file) {
    return res.status(400).json({
      message: "Image file is required",
    });
  }

  const uploadImage = await imagekit.files.upload({
    file: req.file.buffer.toString("base64"),
    fileName: `${Date.now()}-${req.file.originalname}`,
  });
  console.log(uploadImage, caption);

  const upload = await Post.create({
    image: uploadImage.url,
    caption,
  });

  res.status(201).json({
    message: "Post Created successfuly",
  });
};

export default createPostController;
