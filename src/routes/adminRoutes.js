const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const planController = require("../controllers/planController");
const auth = require("../middlewares/authMiddle");
const role = require("../middlewares/roleMiddle");

router.get("/all-subscriptions",auth,role("admin"),adminController.getAllSubscriptions);
router.post("/plans",auth,role("admin"),planController.createPlan);

module.exports = router;
