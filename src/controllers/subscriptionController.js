const Subscription = require("../models/subsribtionModal");
const Plan = require("../models/planModal");
const razorpay = require("../config/razorpay");
const crypto = require("crypto");


// Subscribe to a plan
exports.subscribe = async (req, res) => {
  try {
    const { planId } = req.params;
    const userId = req.user.id;

    const plan = await Plan.findById(planId);
    if (!plan)
      return res.status(404).json({ message: "Plan not found" });

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + plan.durationDays);

    const subscription = await Subscription.create({
      userId,
      planId,
      startDate,
      endDate,
      status: "active",
    });

    res.status(201).json({
      message: "Subscribed successfully",
      subscription,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get logged-in user's active subscription
exports.mySubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      userId: req.user.id,
      status: "active",
    }).populate("planId");

    res.json(subscription);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const { planId } = req.body;

    const plan = await Plan.findById(planId);
    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    const options = {
      amount: plan.price * 100, // Razorpay uses paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      plan,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create order" });
  }
};
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      planId,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Invalid signature" });
    }

    // Create subscription
    const plan = await Plan.findById(planId);

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + plan.durationDays);

    await Subscription.create({
      user: req.user.id,
      plan: plan._id,
      startDate,
      endDate,
      status: "active",
    });

    res.json({ message: "Payment successful & subscription created" });
  } catch (error) {
    res.status(500).json({ message: "Payment verification failed" });
  }
};

