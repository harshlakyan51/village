const express = require("express");

const router = express.Router();

const {
  getMyHousehold,
  getMyMembers,
  getMyComplaints,
} = require("../controllers/myController");

const { authorize } = require("../middleware/auth");

// ==========================================
// My Household
// ==========================================

router.get(
  "/household",
  authorize(["MEMBER"]),
  getMyHousehold
);

// ==========================================
// My Family Members
// ==========================================

router.get(
  "/members",
  authorize(["MEMBER"]),
  getMyMembers
);

// ==========================================
// My Complaints
// ==========================================

router.get(
  "/complaints",
  authorize(["MEMBER"]),
  getMyComplaints
);

module.exports = router;