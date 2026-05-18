const express = require('express');
const router = express.Router();

const { createHousehold, updateHousehold, getHouseholdById, getHouseholds } = require('../controllers/householdController');

router.post('/', createHousehold);
router.get('/', getHouseholds);
router.get('/:id', getHouseholdById);
router.put('/:id', updateHousehold);

module.exports = router;