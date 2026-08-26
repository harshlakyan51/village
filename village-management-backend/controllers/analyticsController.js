const Ward = require("../models/Ward");
const Household = require("../models/household");
const Member = require("../models/member");
const Complaint = require("../models/complaint");

// Dashboard
exports.getDashboardAnalytics = async (req, res) => {
  try {

    // ============================
    // Overview Cards
    // ============================

    const totalWards = await Ward.countDocuments({
      isActive: true,
    });

    const totalHouseholds = await Household.countDocuments();

    const totalMembers = await Member.countDocuments({
      isActive: true,
    });

    const totalComplaints = await Complaint.countDocuments();

    // ============================
    // Household Statistics
    // ============================

    const activeHouseholds = await Household.countDocuments({
      status: "ACTIVE",
    });

    const inactiveHouseholds = await Household.countDocuments({
      status: "INACTIVE",
    });

    const migratedHouseholds = await Household.countDocuments({
      status: "MIGRATED",
    });

    // ============================
    // Complaint Statistics
    // ============================

    const pendingComplaints = await Complaint.countDocuments({
      status: "PENDING",
    });

    const inProgressComplaints =
      await Complaint.countDocuments({
        status: "IN_PROGRESS",
      });

    const resolvedComplaints =
      await Complaint.countDocuments({
        status: "RESOLVED",
      });

    const rejectedComplaints =
      await Complaint.countDocuments({
        status: "REJECTED",
      });

    // ============================
    // Recent Complaints
    // ============================

    const recentComplaints = await Complaint.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select(
        "title status priority category createdAt"
      )
      .populate("raisedBy", "name")
      .populate("householdId", "houseNumber");

    // ============================
    // Recent Members
    // ============================

    const recentMembers = await Member.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select(
        "name gender contactNumber createdAt"
      )
      .populate("ward", "name")
      .populate("householdId", "houseNumber");

    // ============================
    // Recent Households
    // ============================

    const recentHouseholds = await Household.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select(
        "houseNumber address status createdAt"
      )
      .populate("ward", "name")
      .populate("headMemberId", "name");

    // ============================
    // Response
    // ============================

    res.status(200).json({
      success: true,

      data: {

        overview: {
          totalWards,
          totalHouseholds,
          totalMembers,
          totalComplaints,
        },

        households: {
          activeHouseholds,
          inactiveHouseholds,
          migratedHouseholds,
        },

        complaints: {
          pendingComplaints,
          inProgressComplaints,
          resolvedComplaints,
          rejectedComplaints,
        },

        recentActivity: {
          recentComplaints,
          recentMembers,
          recentHouseholds,
        },
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Household Analytics
exports.getHouseholdAnalytics = async (req, res) => {
  try {

    // ==========================================
    // Overall Statistics
    // ==========================================

    const totalHouseholds = await Household.countDocuments();

    const activeHouseholds = await Household.countDocuments({
      status: "ACTIVE",
    });

    const inactiveHouseholds = await Household.countDocuments({
      status: "INACTIVE",
    });

    const migratedHouseholds = await Household.countDocuments({
      status: "MIGRATED",
    });

    // ==========================================
    // Average Family Size
    // ==========================================

    const totalMembers = await Member.countDocuments({
      isActive: true,
    });

    const averageFamilySize =
      totalHouseholds === 0
        ? 0
        : Number(
            (totalMembers / totalHouseholds).toFixed(2)
          );

    // ==========================================
    // Largest Household
    // ==========================================

    const largestHousehold = await Household.findOne()
      .sort({ members: -1 })
      .populate("headMemberId", "name")
      .populate("ward", "name");

    // ==========================================
    // Smallest Household
    // ==========================================

    const smallestHousehold = await Household.findOne()
      .sort({ members: 1 })
      .populate("headMemberId", "name")
      .populate("ward", "name");

    // ==========================================
    // Households Per Ward
    // ==========================================

    const householdsPerWard =
      await Household.aggregate([
        {
          $group: {
            _id: "$ward",
            households: {
              $sum: 1,
            },
          },
        },
        {
          $lookup: {
            from: "wards",
            localField: "_id",
            foreignField: "_id",
            as: "ward",
          },
        },
        {
          $unwind: "$ward",
        },
        {
          $project: {
            _id: 0,
            wardName: "$ward.name",
            households: 1,
          },
        },
        {
          $sort: {
            households: -1,
          },
        },
      ]);

    // ==========================================
    // Recent Households
    // ==========================================

    const recentHouseholds = await Household.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select(
        "houseNumber address status createdAt"
      )
      .populate("ward", "name")
      .populate("headMemberId", "name");

    // ==========================================
    // Response
    // ==========================================

    res.status(200).json({
      success: true,

      data: {

        overview: {
          totalHouseholds,
          activeHouseholds,
          inactiveHouseholds,
          migratedHouseholds,
          averageFamilySize,
        },

        largestHousehold,

        smallestHousehold,

        householdsPerWard,

        recentHouseholds,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Member Analytics
exports.getMemberAnalytics = async (req, res) => {
  try {

    // ==========================================
    // Overall Statistics
    // ==========================================

    const totalMembers = await Member.countDocuments();

    const activeMembers = await Member.countDocuments({
      isActive: true,
    });

    const inactiveMembers = await Member.countDocuments({
      isActive: false,
    });

    const householdHeads = await Member.countDocuments({
      isHead: true,
    });

    // ==========================================
    // Gender Statistics
    // ==========================================

    const maleMembers = await Member.countDocuments({
      gender: "Male",
      isActive: true,
    });

    const femaleMembers = await Member.countDocuments({
      gender: "Female",
      isActive: true,
    });

    const otherMembers = await Member.countDocuments({
      gender: "Other",
      isActive: true,
    });

    // ==========================================
    // Age Group Statistics
    // ==========================================

    const children = await Member.countDocuments({
      age: { $lt: 18 },
      isActive: true,
    });

    const adults = await Member.countDocuments({
      age: {
        $gte: 18,
        $lt: 60,
      },
      isActive: true,
    });

    const seniorCitizens =
      await Member.countDocuments({
        age: { $gte: 60 },
        isActive: true,
      });

    // ==========================================
    // Members Per Ward
    // ==========================================

    const membersPerWard =
      await Member.aggregate([
        {
          $match: {
            isActive: true,
          },
        },
        {
          $group: {
            _id: "$ward",
            members: {
              $sum: 1,
            },
          },
        },
        {
          $lookup: {
            from: "wards",
            localField: "_id",
            foreignField: "_id",
            as: "ward",
          },
        },
        {
          $unwind: "$ward",
        },
        {
          $project: {
            _id: 0,
            wardName: "$ward.name",
            members: 1,
          },
        },
        {
          $sort: {
            members: -1,
          },
        },
      ]);

    // ==========================================
    // Recent Members
    // ==========================================

    const recentMembers = await Member.find()
      .sort({
        createdAt: -1,
      })
      .limit(5)
      .select(
        "name age gender contactNumber createdAt"
      )
      .populate("ward", "name")
      .populate(
        "householdId",
        "houseNumber"
      );

    // ==========================================
    // Response
    // ==========================================

    res.status(200).json({
      success: true,

      data: {

        overview: {
          totalMembers,
          activeMembers,
          inactiveMembers,
          householdHeads,
        },

        genderDistribution: {
          maleMembers,
          femaleMembers,
          otherMembers,
        },

        ageDistribution: {
          children,
          adults,
          seniorCitizens,
        },

        membersPerWard,

        recentMembers,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Complaint Analytics
exports.getComplaintAnalytics = async (req, res) => {
  try {

    // ==========================================
    // Overall Statistics
    // ==========================================

    const totalComplaints = await Complaint.countDocuments();

    const pendingComplaints = await Complaint.countDocuments({
      status: "PENDING",
    });

    const inProgressComplaints =
      await Complaint.countDocuments({
        status: "IN_PROGRESS",
      });

    const resolvedComplaints =
      await Complaint.countDocuments({
        status: "RESOLVED",
      });

    const rejectedComplaints =
      await Complaint.countDocuments({
        status: "REJECTED",
      });

    // ==========================================
    // Priority Statistics
    // ==========================================

    const lowPriority = await Complaint.countDocuments({
      priority: "Low",
    });

    const mediumPriority = await Complaint.countDocuments({
      priority: "Medium",
    });

    const highPriority = await Complaint.countDocuments({
      priority: "High",
    });

    // ==========================================
    // Complaints By Category
    // ==========================================

    const complaintsByCategory =
      await Complaint.aggregate([
        {
          $group: {
            _id: "$category",
            count: {
              $sum: 1,
            },
          },
        },
        {
          $project: {
            _id: 0,
            category: "$_id",
            count: 1,
          },
        },
        {
          $sort: {
            count: -1,
          },
        },
      ]);

    // ==========================================
    // Complaints By Ward
    // ==========================================

    const complaintsByWard =
      await Complaint.aggregate([
        {
          $group: {
            _id: "$ward",
            complaints: {
              $sum: 1,
            },
          },
        },
        {
          $lookup: {
            from: "wards",
            localField: "_id",
            foreignField: "_id",
            as: "ward",
          },
        },
        {
          $unwind: "$ward",
        },
        {
          $project: {
            _id: 0,
            wardName: "$ward.name",
            complaints: 1,
          },
        },
        {
          $sort: {
            complaints: -1,
          },
        },
      ]);

    // ==========================================
    // Recent Complaints
    // ==========================================

    const recentComplaints =
      await Complaint.find()
        .sort({
          createdAt: -1,
        })
        .limit(5)
        .select(
          "title category priority status createdAt"
        )
        .populate("raisedBy", "name")
        .populate(
          "householdId",
          "houseNumber"
        )
        .populate("ward", "name");

    // ==========================================
    // Response
    // ==========================================

    res.status(200).json({
      success: true,

      data: {

        overview: {
          totalComplaints,
          pendingComplaints,
          inProgressComplaints,
          resolvedComplaints,
          rejectedComplaints,
        },

        priorityDistribution: {
          lowPriority,
          mediumPriority,
          highPriority,
        },

        complaintsByCategory,

        complaintsByWard,

        recentComplaints,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Ward Analytics
exports.getWardAnalytics = async (req, res) => {
  try {

    // ==========================================
    // Overall Statistics
    // ==========================================

    const totalWards = await Ward.countDocuments({
      //isActive: true,
    });

    // ==========================================
    // Population, Households & Complaints Per Ward
    // ==========================================

    const wardAnalytics = await Ward.aggregate([
      {
        $match: {
         // isActive: true,
        },
      },

      {
        $lookup: {
          from: "members",
          localField: "_id",
          foreignField: "ward",
          as: "members",
        },
      },

      {
        $lookup: {
          from: "households",
          localField: "_id",
          foreignField: "ward",
          as: "households",
        },
      },

      {
        $lookup: {
          from: "complaints",
          localField: "_id",
          foreignField: "ward",
          as: "complaints",
        },
      },

      {
        $project: {

          _id: 1,

          wardName: "$name",

          wardCode: "$code",

          population: {
            $size: "$members",
          },

          households: {
            $size: "$households",
          },

          complaints: {
            $size: "$complaints",
          },

          activeHouseholds: {
            $size: {
              $filter: {
                input: "$households",
                as: "household",
                cond: {
                  $eq: [
                    "$$household.status",
                    "ACTIVE",
                  ],
                },
              },
            },
          },

          inactiveHouseholds: {
            $size: {
              $filter: {
                input: "$households",
                as: "household",
                cond: {
                  $eq: [
                    "$$household.status",
                    "INACTIVE",
                  ],
                },
              },
            },
          },

          migratedHouseholds: {
            $size: {
              $filter: {
                input: "$households",
                as: "household",
                cond: {
                  $eq: [
                    "$$household.status",
                    "MIGRATED",
                  ],
                },
              },
            },
          },
        },
      },

      {
        $sort: {
          population: -1,
        },
      },
    ]);

    // ==========================================
    // Largest Ward
    // ==========================================

    const largestWard =
      wardAnalytics.length > 0
        ? wardAnalytics[0]
        : null;

    // ==========================================
    // Smallest Ward
    // ==========================================

    const smallestWard =
      wardAnalytics.length > 0
        ? wardAnalytics[
            wardAnalytics.length - 1
          ]
        : null;

    // ==========================================
    // Recent Wards
    // ==========================================

    const recentWards = await Ward.find({
      //isActive: true,
    })
      .sort({
        createdAt: -1,
      })
      .limit(5)
      .select(
        "name code description createdAt"
      );

    // ==========================================
    // Response
    // ==========================================

    res.status(200).json({
      success: true,

      data: {

        overview: {
          totalWards,
        },

        largestWard,

        smallestWard,

        wardAnalytics,

        recentWards,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};