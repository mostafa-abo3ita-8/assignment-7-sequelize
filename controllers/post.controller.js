import Post from "../models/Post.js";
import User from "../models/User.js";
import Comment from "../models/Comment.js";

import sequelize from "../config/database.js";

// ======================================================
// 1) CREATE POST
// ======================================================

export const createPost = async (req, res) => {
  try {
    const post = new Post(req.body);

    await post.save();

    res.status(201).json({
      message: "post created successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 2) DELETE POST
// ======================================================

export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;

    const { userId } = req.body;

    const post = await Post.findByPk(postId);

    if (!post) {
      return res.status(404).json({
        message: "post not found",
      });
    }

    if (post.userId != userId) {
      return res.status(403).json({
        message: "you are not authorized to delete this post",
      });
    }

    await post.destroy();

    res.json({
      message: "post deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 3) GET POSTS DETAILS
// ======================================================

export const getPostsDetails = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"],

      include: [
        {
          model: User,

          attributes: ["id", "name"],
        },

        {
          model: Comment,

          attributes: ["id", "content"],
        },
      ],
    });

    res.json(posts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 4) GET POSTS WITH COMMENT COUNT
// ======================================================

export const getPostsCommentCount = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: [
        "id",
        "title",

        [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentCount"],
      ],

      include: [
        {
          model: Comment,

          attributes: [],
        },
      ],

      group: ["Post.id"],
    });

    res.json(posts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
