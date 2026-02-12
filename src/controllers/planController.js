const Plan = require("../models/planModal");

exports.getPlans = async (req, res) => {
  try {
    const plans = await Plan.find();
    res.json(plans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// CREATE new plan (Admin only)
exports.createPlan = async (req, res) => {
  try {
    const { name, price, features, durationDays } = req.body;

    if (!name || !price || !durationDays) {
      return res.status(400).json({
        message: "Name, price and durationDays are required",
      });
    }

    const existing = await Plan.findOne({ name });
    if (existing) {
      return res.status(400).json({
        message: "Plan already exists",
      });
    }

    const plan = await Plan.create({
      name,
      price,
      features: features || [],
      durationDays,
    });

    res.status(201).json({
      message: "Plan created successfully",
      plan,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create plan" });
  }
};