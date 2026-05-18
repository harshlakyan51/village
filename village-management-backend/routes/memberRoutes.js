const express = require('express');
const router = express.Router();

const {
  createMember,
  updateMember,
  deleteMember,
  getMembers,
  getMemberById,
  getMembersByHousehold
} = require('../controllers/memberController');

// ➕ Create
router.post('/', createMember);

// 📥 Get all
router.get('/', getMembers);

// 🏠 Get members of household (IMPORTANT: place before :id)
router.get('/household/:householdId', getMembersByHousehold);

// 🔍 Get one
router.get('/:id', getMemberById);

// ✏️ Update
router.put('/:id', updateMember);

// ❌ Delete
router.delete('/:id', deleteMember);

module.exports = router;