const express = require("express");

const router = express.Router();

const {
  createComment,
  getComments,
} = require("../controllers/comment.controller");

const { protect } = require("../middleware/auth.middleware");

// Add a comment to a post
router.post("/:id", protect, createComment);

// Get all comments for a post
router.get("/:id", getComments);

module.exports = router;