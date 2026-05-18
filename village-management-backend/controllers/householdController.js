const Household = require('../models/household');

exports.createHousehold = async (req, res) => {
 
    try {
        const { houseNumber, address, headName, contactNumber } = req.body;
        if (!houseNumber || !address || !headName || !contactNumber) {
            return res.status(400).json({
                message: "Required feilds are missing"
            });
        }
        const household = await Household.create({
            houseNumber,
            address,
            headName,
            contactNumber
        });
        res.status(201).json({
            success: true,
            data: household
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message:err.message
        })
    }
}

exports.updateHousehold = async (req, res) => {
  try {
    const { houseNumber, address, headName, contactNumber } = req.body;

    const updatedHousehold = await Household.findByIdAndUpdate(
      req.params.id,
      {
        houseNumber,
        address,
        headName,
        contactNumber
      },
      {
        new: true,          // return updated document
        runValidators: true // apply schema validation
      }
    );

    if (!updatedHousehold) {
      return res.status(404).json({
        message: "Household not found"
      });
    }

    res.status(200).json({
      success: true,
      data: updatedHousehold
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.getHouseholds = async (req, res) => {
  try {
    const households = await Household.find();
    res.status(200).json(households);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getHouseholdById = async (req, res) => {
  try {
    const household = await Household.findById(req.params.id);

    if (!household) {
      return res.status(404).json({
        success: false,
        message: "Household not found"
      });
    }

    res.status(200).json({
      success: true,
      data: household
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};