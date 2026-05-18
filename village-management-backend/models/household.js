const mongoose = require('mongoose');

const householdSchema = new mongoose.Schema({
    houseNumber: {
        type: String,
        required: true,
        unique: true
    },
        address: {
        type: String,
        required: true
    },
    headName: {
        type: String,
        required: true
    },
    contactNumber: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Household', householdSchema);