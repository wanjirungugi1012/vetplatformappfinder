const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admincontroller");

// Admin login
router.post("/login", adminController.login);

// Approve vet
router.put("/verify/:vetId", adminController.verifyVet);

// Reject vet
router.put("/reject/:vetId", adminController.rejectVet);

module.exports = router;
