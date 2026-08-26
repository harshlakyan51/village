const Member = require("../models/member");
const Ward = require("../models/Ward");
const Household = require("../models/household");
const bcrypt = require("bcrypt");

// ==============================
// CREATE MEMBERx
// ==============================

exports.createMember = async (req, res) => {
  try {
    const { name, age, gender, contactNumber, relation, ward } = req.body;

    // Validate required fields
    if (!name || !age || !gender || !ward) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing",
      });
    }

    // Check ward exists
    const wardExists = await Ward.findById(ward);

    if (!wardExists) {
      return res.status(404).json({
        success: false,
        message: "Ward not found",
      });
    }

    // Hash default password
    const hashedPassword = await bcrypt.hash("00000000", 10);

    // Create member
    const newMember = await Member.create({
      name,
      age,
      gender,
      contactNumber,
      relation,
      ward,
      password: hashedPassword,
      canLogin: false,
      householdId: null,
      isHead: false,
    });

    res.status(201).json({
      success: true,
      message: "Member created successfully",
      data: newMember,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ==============================
// GET ALL MEMBERS
// ==============================

exports.getMembers = async (req, res) => {
  try {
    const filter = {
      isActive: true,
    };

    // Filter by ward
    if (req.query.ward) {
      filter.ward = req.query.ward;
    }

    // Filter by household
    if (req.query.householdId) {
      filter.householdId = req.query.householdId;
    }

    const members = await Member.find(filter)
      .select("-password")
      .populate("ward")
      .populate("householdId");

    res.status(200).json({
      success: true,
      count: members.length,
      data: members,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ==============================
// GET MEMBER BY ID
// ==============================

exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id)
      .select("-password")
      .populate("ward")
      .populate("householdId");

    if (!member || !member.isActive) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    res.status(200).json({
      success: true,
      data: member,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ==============================
// UPDATE MEMBER
// ==============================

exports.updateMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member || !member.isActive) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    const { name, age, gender, contactNumber, relation, password } = req.body;

    // Only allow safe fields
    if (name !== undefined) member.name = name;
    if (age !== undefined) member.age = age;
    if (gender !== undefined) member.gender = gender;
    if (contactNumber !== undefined) member.contactNumber = contactNumber;
    if (relation !== undefined) member.relation = relation;

    // Password update
    if (password !== undefined) {
      const hashedPassword = await bcrypt.hash(password, 10);

      member.password = hashedPassword;
    }

    await member.save();

    res.status(200).json({
      success: true,
      message: "Member updated successfully",
      data: member,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ==============================
// DELETE MEMBER (SOFT DELETE)
// ==============================

exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member || !member.isActive) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    // Prevent deleting household head
    if (member.isHead) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete household head. Assign new head first.",
      });
    }

    // Soft delete
    member.isActive = false;

    await member.save();

    // Remove from household members array if assigned
    if (member.householdId) {
      await Household.findByIdAndUpdate(member.householdId, {
        $pull: {
          members: member._id,
        },
      });
    }

    res.status(200).json({
      success: true,
      message: "Member deactivated successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ==============================
// GET MEMBERS BY HOUSEHOLD
// ==============================

exports.getMembersByHousehold = async (req, res) => {
  try {
    const members = await Member.find({
      householdId: req.params.householdId,
      isActive: true,
    }).select("-password");

    res.status(200).json({
      success: true,
      count: members.length,
      data: members,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ==============================
// GET UNASSIGNED MEMBERS
// ==============================

exports.getUnassignedMembers = async (req, res) => {
  try {
    const filter = {
      householdId: null,
      isActive: true,
    };

    // Optional ward filter
    if (req.query.ward) {
      filter.ward = req.query.ward;
    }

    const members = await Member.find(filter)
      .select("-password")
      .populate("ward");

    res.status(200).json({
      success: true,
      count: members.length,
      data: members,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// GET LOGGED-IN MEMBER FAMILY
// ======================================

exports.getMyFamily = async (req, res) => {
  try {
    const member = await Member.findById(req.member.id);

    if (!member || !member.isActive) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    if (!member.householdId) {
      return res.status(404).json({
        success: false,
        message: "You are not assigned to a household",
      });
    }

    const members = await Member.find({
      householdId: member.householdId,
      isActive: true,
    })
      .select("-password")
      .populate("ward");

    res.status(200).json({
      success: true,
      count: members.length,
      data: members,
    });
  } catch (error) {
    console.error("GET MY FAMILY ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
