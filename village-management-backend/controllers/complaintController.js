const Complaint = require("../models/complaint");
const mongoose = require("mongoose");
const Member = require("../models/member");
exports.createComplaint = async (req, res) => {
  try {
    const { title, description, category, priority } = req.body;

    // Validate complaint fields
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    // Get the logged-in member from JWT
    const member = await Member.findById(req.member.id);

    if (!member || !member.isActive) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    // Member must belong to a household
    if (!member.householdId) {
      return res.status(400).json({
        success: false,
        message: "Member is not assigned to a household",
      });
    }

    // Member must belong to a ward
    if (!member.ward) {
      return res.status(400).json({
        success: false,
        message: "Member is not assigned to a ward",
      });
    }

    // Create complaint using logged-in member details
    const complaint = await Complaint.create({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,

      // Automatically obtained from logged-in member
      ward: member.ward,
      householdId: member.householdId,
      raisedBy: member._id,
    });

    res.status(201).json({
      success: true,
      message: "Complaint created successfully",
      data: complaint,
    });
  } catch (error) {
    console.error("Create complaint error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
exports.getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("householdId")
      .populate("ward")
      .populate("raisedBy")
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate("householdId")
      .populate("ward")
      .populate("raisedBy");

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = ["PENDING", "IN_PROGRESS", "RESOLVED", "REJECTED"];
    if (!allowedStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    );

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.json({ message: "Complaint deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getComplaintsByHousehold = async (req, res) => {
  try {
    const { householdId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(householdId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid household ID",
      });
    }

    const complaints = await Complaint.find({
      householdId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
