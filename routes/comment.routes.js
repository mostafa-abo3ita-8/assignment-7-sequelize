import { Router } from "express";

import {
  createBulkComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails,
} from "../controllers/comment.controller.js";

const router = Router();

// create bulk comments
router.post("/", createBulkComments);

// update comment
router.patch("/:commentId", updateComment);

// find or create
router.post("/find-or-create", findOrCreateComment);

// search comments
router.get("/search", searchComments);

// newest comments
router.get("/newest/:postId", getNewestComments);

// comment details
router.get("/details/:id", getCommentDetails);

export default router;
