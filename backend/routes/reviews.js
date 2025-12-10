const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewcontroller");

// Get reviews for a vet
router.get("/:vetId", reviewController.getReviews);

// Add a review
router.post("/:vetId", reviewController.addReview);

module.exports = router;
