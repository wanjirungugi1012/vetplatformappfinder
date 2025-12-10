const express = require("express");
const router = express.Router();
const vetsController = require("../controllers/vetsController");

// Routes
router.get("/", vetsController.getVets);
router.post("/", vetsController.addVet);

module.exports = router;
