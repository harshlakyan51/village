const express = require("express");

const router = express.Router();

const {
  createMember,
  updateMember,
  deleteMember,
  getMembers,
  getMemberById,
  getMembersByHousehold,
  getUnassignedMembers,
  getMyFamily,
} = require("../controllers/memberController");

const authAdmin = require("../middleware/authAdmin");
const authMember = require("../middleware/authMember");
// Create member
router.post("/", authAdmin, createMember);

// Get all members
router.get("/", authAdmin, getMembers);

// Get unassigned members
router.get("/unassigned/list", authAdmin, getUnassignedMembers);

// Get members by household
router.get("/household/:householdId", authAdmin, getMembersByHousehold);

router.get("/my-family", authMember, getMyFamily);
// Get single member
router.get("/:id", authAdmin, getMemberById);

// Update member
router.put("/:id", authAdmin, updateMember);

// Delete member
router.delete("/:id", authAdmin, deleteMember);

module.exports = router;
