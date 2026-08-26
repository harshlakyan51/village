const express = require("express");

const {createWard,  getAllWards,  getWardById,  updateWard,  deleteWard,} = require("../controllers/wardController");

const authAdmin = require("../middleware/authAdmin");

const router = express.Router();

// CREATE WARD
router.post( "/",  authAdmin,  createWard
);

// GET ALL WARDS
router.get(  "/",  authAdmin,  getAllWards);

// GET WARD BY ID
router.get(  "/:id",  authAdmin,  getWardById);

// UPDATE WARD 
router.put("/:id", authAdmin, updateWard);

// DELETE WARD 
router.delete("/:id",authAdmin,deleteWard);

module.exports = router;