const mongoose = require("mongoose");

const Ward = require("../models/Ward");
const Household = require("../models/household");
const Member = require("../models/member");

// =================================================
// CREATE WARD
// =================================================

exports.createWard = async (req, res) => {
  try {
    const { name, code, description } = req.body;

    // Validation
    if (!name || !code) {
      return res.status(400).json({
        success: false,
        message: "Name and code are required",
      });
    }

    // Duplicate check
    const existingWard = await Ward.findOne({
      $or: [{ name }, { code }],
    });

    if (existingWard) {
      return res.status(400).json({
        success: false,
        message: "Ward already exists",
      });
    }

    const ward = await Ward.create({
      name,
      code,
      description,
    });

    res.status(201).json({
      success: true,
      data: ward,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =================================================
// GET ALL WARDS
// =================================================

exports.getAllWards = async (req, res) => {
  try {
    const wards = await Ward.find();

    res.status(200).json({
      success: true,
      count: wards.length,
      data: wards,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =================================================
// GET SINGLE WARD
// =================================================

exports.getWardById = async (req, res) => {
  try {
    const { id } = req.params;

    // Invalid ID check
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ward ID",
      });
    }

    const ward = await Ward.findById(id);

    if (!ward) {
      return res.status(404).json({
        success: false,
        message: "Ward not found",
      });
    }

    // Total households
    const householdCount = await Household.countDocuments({
      ward: id,
    });

    // Get households
    const households = await Household.find({
      ward: id,
    });

    // Get IDs
    const householdIds = households.map((h) => h._id);

    // Total population
    const population = await Member.countDocuments({
      householdId: {
        $in: householdIds,
      },
    });

    res.status(200).json({
      success: true,
      data: {
        ward,
        householdCount,
        population,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =================================================
// UPDATE WARD
// =================================================

exports.updateWard = async (req, res) => {
  try {
    const { id } = req.params;

    // Invalid ID check
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ward ID",
      });
    }

    const ward = await Ward.findById(id);

    if (!ward) {
      return res.status(404).json({
        success: false,
        message: "Ward not found",
      });
    }
    const updatedWard = await Ward.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: updatedWard,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
    s;
  }
};

// =================================================
// DELETE WARD
// =================================================

exports.deleteWard = async (req, res) => {
  try {
    const { id } = req.params;

    // Invalid ID check
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ward ID",
      });
    }

    const ward = await Ward.findById(id);

    if (!ward) {
      return res.status(404).json({
        success: false,
        message: "Ward not found",
      });
    }

    // Check linked households
    const householdCount = await Household.countDocuments({
      ward: id,
    });

    if (householdCount > 0) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete ward with households",
      });
    }

    await Ward.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Ward deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
