const Admin = require("../models/admin");
const Member = require("../models/member");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Admin Login
exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      {
        id: admin._id,
        role: "ADMIN",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    res.status(200).json({
      success: true,
      message: "Admin login successful",
      token,
      role: "ADMIN",
      user: {
        id: admin._id,
        email: admin.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Member Login
exports.memberLogin = async (req, res) => {
  try {
    const { contactNumber, password } = req.body;

    if (!contactNumber || !password) {
      return res.status(400).json({
        success: false,
        message: "Contact number and password are required",
      });
    }

    const member = await Member.findOne({
      contactNumber,
      isActive: true,
    });

    if (!member) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    if (!member.canLogin) {
      return res.status(403).json({
        success: false,
        message: "Login access not granted",
      });
    }

    const isMatch = await bcrypt.compare(password, member.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      {
        id: member._id,
        contactNumber: member.contactNumber,
        role: "MEMBER",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    res.status(200).json({
      success: true,
      message: "Member login successful",
      token,
      role: "MEMBER",
      user: {
        id: member._id,
        name: member.name,
        contactNumber: member.contactNumber,
        householdId: member.householdId,
        isHead: member.isHead,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
