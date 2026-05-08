import { Router } from "express";

import {
  createPost,
  deletePost,
  getPostsDetails,
  getPostsCommentCount,
} from "../controllers/post.controller.js";

const router = Router();

// create post
router.post("/", createPost);

// delete post
router.delete("/:postId", deletePost);

// posts details
router.get("/details", getPostsDetails);

// posts comment count
router.get("/comment-count", getPostsCommentCount);

export default router;
