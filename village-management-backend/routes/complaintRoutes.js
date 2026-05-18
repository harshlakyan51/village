const express = require('express');
const router = express.Router();
const controller = require('../controllers/complaintController');
const authMiddleware=require('../middleware/authMiddleware')

//  CREATE
router.post('/', controller.createComplaint);

//  READ ALL
router.get('/', controller.getAllComplaints);

//  Get complaints by household (specific FIRST)
router.get('/household/:householdId', controller.getComplaintsByHousehold);

//  GET ONE
router.get('/:id', controller.getComplaintById);

//  UPDATE STATUS
router.patch('/:id/status', controller.updateComplaintStatus);

//  DELETE
router.delete('/:id', authMiddleware,controller.deleteComplaint);

module.exports = router;