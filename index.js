import express from "express";

import sequelize from "./config/database.js";

import "./models/index.js";

import userRoutes from "./routes/user.routes.js";
import postRoutes from "./routes/post.routes.js";
import commentRoutes from "./routes/comment.routes.js";

const app = express();


app.use(express.json());

// routes
app.use("/users", userRoutes);

app.use("/posts", postRoutes);

app.use("/comments", commentRoutes);

// database connection
sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database Connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(3000, () => {
  console.log("Server Running");
});
