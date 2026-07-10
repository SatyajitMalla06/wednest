const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/auth.middleware");
const { profile } = require("../controllers/user.controller");

router.get("/profile", protect, profile);

module.exports = router;