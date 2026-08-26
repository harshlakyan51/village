const express = require("express");

const router = express.Router();

const {
  getDashboardAnalytics,
  getHouseholdAnalytics,
  getMemberAnalytics,
  getComplaintAnalytics,
  getWardAnalytics,
} = require("../controllers/analyticsController");
const {
    authorize
} = require("../middleware/auth");

// =====================================
// Dashboard Analytics
// =====================================
router.get(
    "/dashboard",
    authorize(["ADMIN","MEMBER"]),
    getDashboardAnalytics
);

router.get(
    "/households",
    authorize(["ADMIN","MEMBER"]),
    getHouseholdAnalytics
);

router.get(
    "/members",
    authorize(["ADMIN","MEMBER"]),
    getMemberAnalytics
);

router.get(
    "/complaints",
    authorize(["ADMIN","MEMBER"]),
    getComplaintAnalytics
);

router.get(
    "/wards",
    authorize(["ADMIN","MEMBER"]),
    getWardAnalytics
);

module.exports = router;