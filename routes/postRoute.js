import express from "express";
// import upload from "../middleware/upload.js";
import createPostController from "../controllers/post.Controller.js";
import getPostController from "../controllers/getPostController.js";
import upload from "../middleware/memery.js";

const router = express.Router();

router.post("/create", upload.single("image"),  createPostController);
router.get("/get", getPostController);

export default router;
