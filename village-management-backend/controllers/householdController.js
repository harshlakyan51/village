const Household = require("../models/household");
const Member = require("../models/member");
const Ward = require("../models/Ward");

// ======================================
// CREATE HOUSEHOLD
// ======================================

exports.createHousehold = async (req, res) => {
  try {
    const { houseNumber, address, ward, headMemberId, members, contactNumber } =
      req.body;

    // =========================
    // Required fields validation
    // =========================

    if (
      !houseNumber ||
      !address ||
      !ward ||
      !headMemberId ||
      !members ||
      members.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing",
      });
    }

    // =========================
    // Check ward exists
    // =========================

    const wardExists = await Ward.findById(ward);

    if (!wardExists) {
      return res.status(404).json({
        success: false,
        message: "Ward not found",
      });
    }

    // =========================
    // Check house number unique
    // =========================

    const existingHouse = await Household.findOne({
      houseNumber,
    });

    if (existingHouse) {
      return res.status(400).json({
        success: false,
        message: "House number already exists",
      });
    }

    // =========================
    // Validate head member
    // =========================

    const headMember = await Member.findById(headMemberId);

    if (!headMember) {
      return res.status(404).json({
        success: false,
        message: "Head member not found",
      });
    }

    if (headMember.age < 18) {
      return res.status(400).json({
        success: false,
        message: "Head member must be adult",
      });
    }
    if (headMember.isHead) {
      return res.status(400).json({
        success: false,
        message: "Member is already head of another household",
      });
    }

    // =========================
    // Ensure head exists in members array
    // =========================

    if (!members.includes(headMemberId)) {
      members.push(headMemberId);
    }

    // Get all members
    const memberDocs = await Member.find({
      _id: { $in: members },
    });

    for (const member of memberDocs) {
      // Same ward validation
      if (member.ward.toString() !== ward) {
        return res.status(400).json({
          success: false,
          message: "All members must belong to same ward",
        });
      }

      // Already assigned validation
      if (member.householdId) {
        return res.status(400).json({
          success: false,
          message: `${member.name} already belongs to another household`,
        });
      }
    }

    // =========================
    // Create household
    // =========================

    const household = await Household.create({
      houseNumber,
      address,
      ward,
      headMemberId,
      members,
      contactNumber,
    });

    // =========================
    // Update all members
    // =========================

    await Member.updateMany(
      {
        _id: { $in: members },
      },
      {
        householdId: household._id,
      },
    );

    // =========================
    // Mark head
    // =========================

    await Member.findByIdAndUpdate(headMemberId, {
      isHead: true,
      canLogin: true,
    });

    res.status(201).json({
      success: true,
      message: "Household created successfully",
      data: household,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// GET ALL HOUSEHOLDS
// ======================================

exports.getHouseholds = async (req, res) => {
  try {
    const filter = {};

    // Optional ward filter
    if (req.query.ward) {
      filter.ward = req.query.ward;
    }

    const households = await Household.find(filter)
      .populate("ward")
      .populate("headMemberId")
      .populate("members");

    res.status(200).json({
      success: true,
      count: households.length,
      data: households,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// GET HOUSEHOLD BY ID
// ======================================

exports.getHouseholdById = async (req, res) => {
  try {
    const household = await Household.findById(req.params.id)
      .populate("ward")
      .populate("headMemberId")
      .populate("members");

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
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// UPDATE HOUSEHOLD
// ======================================

exports.updateHousehold = async (req, res) => {
  try {
    const household = await Household.findById(req.params.id);

    if (!household) {
      return res.status(404).json({
        success: false,
        message: "Household not found",
      });
    }

    const { houseNumber, address, contactNumber, status } = req.body;

    // Safe updates only
    if (houseNumber !== undefined) household.houseNumber = houseNumber;

    if (address !== undefined) household.address = address;

    if (contactNumber !== undefined) household.contactNumber = contactNumber;

    if (status !== undefined) household.status = status;

    await household.save();

    res.status(200).json({
      success: true,
      message: "Household updated successfully",
      data: household,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// DELETE HOUSEHOLD
// ======================================

exports.deleteHousehold = async (req, res) => {
  try {
    const household = await Household.findById(req.params.id);

    if (!household) {
      return res.status(404).json({
        success: false,
        message: "Household not found",
      });
    }

    // Remove household assignment from members
    await Member.updateMany(
      {
        householdId: household._id,
      },
      {
        householdId: null,
        isHead: false,
      },
    );

    // Delete household
    await Household.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Household deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// GET LOGGED-IN MEMBER HOUSEHOLD
// ======================================

exports.getMyHousehold = async (req, res) => {
  try {
    console.log("MY HOUSEHOLD - req.member:", req.member);

    if (!req.member || !req.member.id) {
      return res.status(401).json({
        success: false,
        message: "Member authentication information not found",
      });
    }

    const member = await Member.findById(req.member.id);

    console.log("MY HOUSEHOLD - member:", member);

    if (!member || !member.isActive) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    console.log("MY HOUSEHOLD - householdId:", member.householdId);

    if (!member.householdId) {
      return res.status(404).json({
        success: false,
        message: "You are not assigned to a household",
      });
    }

    const household = await Household.findById(member.householdId)
      .populate("ward")
      .populate("headMemberId")
      .populate("members");

    if (!household) {
      return res.status(404).json({
        success: false,
        message: "Household not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: household,
    });
  } catch (error) {
    console.error("GET MY HOUSEHOLD ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
