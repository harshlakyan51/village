const Complaint = require('../models/complaint');
const mongoose = require('mongoose');

exports.createComplaint = async (req, res) => {
    try {
        const { title, description, householdId } = req.body;

        if (!title || !householdId) {
            return res.status(400).json({ message: "Title and householdId are required" });
        }

        const complaint = await Complaint.create({
            title,
            description,
            householdId,
            createdBy: "admin"
        });

        res.status(201).json(complaint);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find()
            .populate('householdId')
            .sort({ createdAt: -1 });

        res.json(complaints);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getComplaintById = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id)
            .populate('householdId');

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

        const allowedStatus = ['OPEN', 'IN_PROGRESS', 'RESOLVED'];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({ message: "Invalid status value" });
        }

        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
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
        message: "Invalid household ID"
      });
    }

    const complaints = await Complaint.find({
      householdId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};