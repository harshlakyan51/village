const express = require("express");

const router = express.Router();

const {
  createHousehold,
  updateHousehold,
  deleteHousehold,
  getHouseholdById,
  getHouseholds,
  getMyHousehold,
} = require("../controllers/householdController");

const authAdmin = require("../middleware/authAdmin");
const authMember = require("../middleware/authMember");
// Create household
router.post("/", authAdmin, createHousehold);

// Get all households
router.get("/", authAdmin, getHouseholds);
// Get logged-in member household
router.get("/my", authMember, getMyHousehold);
// Get single household
router.get("/:id", authAdmin, getHouseholdById);

// Update household
router.put("/:id", authAdmin, updateHousehold);

// Delete household
router.delete("/:id", authAdmin, deleteHousehold);

/// ======================================
// MEMBER
// ======================================

module.exports = router;
