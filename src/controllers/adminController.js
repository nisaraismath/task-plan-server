const Subscription = require("../models/subsribtionModal");

exports.getAllSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find()
      .populate("userId", "name email")
      .populate("planId", "name price");

    res.json(subscriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
