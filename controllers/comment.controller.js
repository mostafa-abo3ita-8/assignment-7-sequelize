import Comment from "../models/Comment.js";
import User from "../models/User.js";
import Post from "../models/Post.js";

import { Op } from "sequelize";

// ======================================================
// 1) CREATE BULK COMMENTS
// ======================================================

export const createBulkComments = async (req, res) => {
  try {
    const { comments } = req.body;

    await Comment.bulkCreate(comments);

    res.status(201).json({
      message: "comments created.",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 2) UPDATE COMMENT
// ======================================================

export const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;

    const { userId, content } = req.body;

    const comment = await Comment.findByPk(commentId);

    if (!comment) {
      return res.status(404).json({
        message: "comment not found.",
      });
    }

    if (comment.userId != userId) {
      return res.status(403).json({
        message: "You are not authorized to update this comment.",
      });
    }

    comment.content = content;

    await comment.save();

    res.json({
      message: "Comment updated.",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 3) FIND OR CREATE COMMENT
// ======================================================

export const findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    const [comment, created] = await Comment.findOrCreate({
      where: {
        postId,
        userId,
        content,
      },

      defaults: {
        postId,
        userId,
        content,
      },
    });

    res.json({
      comment,
      created,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 4) SEARCH COMMENTS
// ======================================================

export const searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    const result = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`,
        },
      },
    });

    if (result.count === 0) {
      return res.status(404).json({
        message: "no comments found.",
      });
    }

    res.json({
      count: result.count,
      comments: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 5) NEWEST COMMENTS
// ======================================================

export const getNewestComments = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await Comment.findAll({
      where: { postId },

      attributes: ["id", "content", "createdAt"],

      order: [["createdAt", "DESC"]],

      limit: 3,
    });

    res.json(comments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 6) COMMENT DETAILS
// ======================================================

export const getCommentDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findByPk(id, {
      attributes: ["id", "content"],

      include: [
        {
          model: User,

          attributes: ["id", "name", "email"],
        },

        {
          model: Post,

          attributes: ["id", "title", "content"],
        },
      ],
    });

    if (!comment) {
      return res.status(404).json({
        message: "no comment found",
      });
    }

    res.json(comment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
