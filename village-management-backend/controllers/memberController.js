const Member = require('../models/member');
const Household = require('../models/household');

exports.createMember = async (req, res) => {
  try {
    const { name, age, gender, householdId } = req.body;

    if (!name || !age || !gender || !householdId) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing"
      });
      }
      
      const household = await Household.findById(householdId);
    if (!household) {
      return res.status(404).json({
        success: false,
        message: "Household not found"
      });
    }

    const newMember = await Member.create({
      name,
      age,
      gender,
      householdId
    });

    res.status(201).json({
      success: true,
      data: newMember
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.updateMember = async (req, res) => {
  try {
    const updatedMember = await Member.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedMember) {
      return res.status(404).json({
        success: false,
        message: "Member not found"
      });
    }

    res.status(200).json({
      success: true,
      data: updatedMember
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Member deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.getMembers = async (req, res) => {
  try {
    const members = await Member.find().populate("householdId");

    res.status(200).json({
      success: true,
      data: members
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found"
      });
    }

    res.status(200).json({
      success: true,
      data: member
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.getMembersByHousehold = async (req, res) => {
  try {
    const members = await Member.find({
      householdId: req.params.householdId
    });

    res.status(200).json({
      success: true,
      count: members.length,
      data: members
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

