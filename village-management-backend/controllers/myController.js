const Member = require("../models/member");
const Household = require("../models/household");
const Complaint = require("../models/complaint");
const mongoose = require("mongoose");

exports.getMyHousehold = async (req, res) => {
  try {

    const member = await Member.findById(req.user.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    if (!member.householdId) {
      return res.status(404).json({
        success: false,
        message: "Member is not assigned to any household",
      });
    }

    const household = await Household.findById(member.householdId)
      .populate("ward", "name code")
      .populate("headMemberId", "name")
      .populate("members", "name age gender relation");

    if (!household) {
      return res.status(404).json({
        success: false,
        message: "Household not found",
      });
    }

    res.status(200).json({
      success: true,
      data: household,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

exports.getMyMembers = async (req, res) => {
  try {

    const member = await Member.findById(req.user.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    if (!member.householdId) {
      return res.status(404).json({
        success: false,
        message: "Member is not assigned to any household",
      });
    }

    const members = await Member.find({
      householdId: member.householdId,
    }).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: members.length,
      data: members,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

exports.getMyComplaints = async (req, res) => {
  try {

    const complaints = await Complaint.find({
      raisedBy: req.user.id,
    })
      .populate("householdId", "houseNumber")
      .populate("ward", "name")
      .sort({ createdAt: -1 });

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