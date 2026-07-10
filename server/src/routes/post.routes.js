const express = require("express");

const router = express.Router();

const {
  createPost,
  getPosts,
  updatePost,
  toggleLike,
} = require("../controllers/post.controller");
const { protect } = require("../middleware/auth.middleware");

// Create a wedding post
router.post("/", protect, createPost);

// Get all wedding posts
router.get("/", getPosts);

router.put("/:id", protect, updatePost);

router.post("/:id/like", protect, toggleLike);

module.exports = router;