const express = require("express");
const router = express.Router();
const role = require("../middlewares/roleMiddle");
const auth = require("../middlewares/authMiddle");
const validate = require("../middlewares/validateMiddle");
const{ registerSchema, loginSchema } = require("../validations/authValidation");

const authController = require("../controllers/authController");
const planController = require("../controllers/planController");
const adminController = require("../controllers/adminController");
const subscriptionController = require("../controllers/subscriptionController");

router.post("/register",validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);
router.get("/plans", planController.getPlans);
router.post("/subscribe/:planId",auth,role("user"),subscriptionController.subscribe);
router.get("/my-subscription",auth,role("user"),subscriptionController.mySubscription);
router.post("/create-order", auth, subscriptionController.createOrder);
router.post("/verify-payment", auth, subscriptionController.verifyPayment);

module.exports = router;