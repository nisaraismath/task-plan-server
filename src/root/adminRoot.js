require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/userModal");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Connected to DB");

    const existingAdmin = await User.findOne({ email: "admin@demo.com" });

    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    await User.create({
      name: "Admin User",
      email: "admin@demo.com",
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin created successfully 👑");
    process.exit();
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
