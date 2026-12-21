const express = require("express");
const router = express.Router();
const controller = require("../controllers/reviewController");

router.get("/", controller.getReviews);
router.get("/:id", controller.getReview);
router.post("/", controller.createReview);
router.put("/:id", controller.replaceReview);
router.patch("/:id", controller.updateReview);
router.delete("/:id", controller.deleteReview);

module.exports = router;
