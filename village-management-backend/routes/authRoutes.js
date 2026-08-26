const express = require("express");

const router = express.Router();

const {
  adminLogin,
  memberLogin,
} = require("../controllers/authController");

// Admin login
router.post(
  "/admin/login",
  adminLogin
);

// Member login
router.post(
  "/member/login",
  memberLogin
);

module.exports = router;