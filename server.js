const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ── Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes
app.use("/api/auth",      require("./routes/auth"));
app.use("/api/shipments", require("./routes/shipment"));
app.use("/api/inventory", require("./routes/inventory"));
app.use("/api/vehicles",  require("./routes/vehicle"));
app.use("/api/reports",   require("./routes/reports"));

// ── Health check
app.get("/health", (req, res) => res.json({ status: "ok", timestamp: new Date() }));

// ── 404 handler
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// ── Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal server error", error: err.message });
});

// ── DB + Server start
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ DB connection failed:", err.message);
    process.exit(1);
  });

module.exports = app;
