import User from "./User.js";
import Post from "./Post.js";
import Comment from "./Comment.js";

// ================= USER & POST =================

// user has many posts
User.hasMany(Post, {
  foreignKey: "userId",
});

// post belongs to user
Post.belongsTo(User, {
  foreignKey: "userId",
});

// ================= USER & COMMENT =================

// user has many comments
User.hasMany(Comment, {
  foreignKey: "userId",
});

// comment belongs to user
Comment.belongsTo(User, {
  foreignKey: "userId",
});

// ================= POST & COMMENT =================

// post has many comments
Post.hasMany(Comment, {
  foreignKey: "postId",
});

// comment belongs to post
Comment.belongsTo(Post, {
  foreignKey: "postId",
});

export { User, Post, Comment };