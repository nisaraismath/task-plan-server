const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const router = require("./routes/routes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors(
    {origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true}
));
app.use(express.json());
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});
app.use("/api/admin", adminRoutes);
app.use("/api", router);

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
