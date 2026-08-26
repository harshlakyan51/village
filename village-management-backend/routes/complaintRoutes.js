const express = require("express");

const router = express.Router();

const {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint,
  getComplaintsByHousehold,
} = require("../controllers/complaintController");

const authAdmin = require(  "../middleware/authAdmin");

const authMember = require(  "../middleware/authMember");


// Create complaint (member or admin)
router.post(  "/",  authMember,  createComplaint);


// Get all complaints (admin only)
router.get(  "/",  authAdmin,  getAllComplaints);


// Get complaints by household
router.get(  "/household/:householdId",  authAdmin,  getComplaintsByHousehold);


// Get single complaint
router.get(  "/:id",  authAdmin,  getComplaintById);


// Update complaint status
router.patch(  "/:id/status",  authAdmin,  updateComplaintStatus);


// Delete complaint
router.delete(  "/:id",  authAdmin,  deleteComplaint);

module.exports = router;