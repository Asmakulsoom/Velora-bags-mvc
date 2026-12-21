// ROUTES: connect each URL and method to a controller function
const express = require("express");
const router = express.Router();
const controller = require("../controllers/bagController");

router.get("/", controller.getBags);
router.get("/:id", controller.getBag);
router.post("/", controller.createBag);
router.put("/:id", controller.replaceBag);
router.patch("/:id", controller.updateBag);
router.delete("/:id", controller.deleteBag);

module.exports = router;
