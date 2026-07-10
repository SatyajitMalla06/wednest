const postRoutes = require("./routes/post.routes");
const userRoutes = require("./routes/user.routes");
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const commentRoutes = require("./routes/comment.routes");
const uploadRoutes = require("./routes/upload.routes");

const authRoutes = require("./routes/auth.routes");

const app = express();

app.use("/api/user", userRoutes);
app.use(cors());

app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/upload", uploadRoutes);
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to WedNest API 🚀",
  });
});

module.exports = app;