import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database.js";

class Post extends Model {}

Post.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    content: {
      type: DataTypes.TEXT,
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },

  {
    sequelize,

    modelName: "Post",

    timestamps: true,

    paranoid: true,
  },
);

export default Post;