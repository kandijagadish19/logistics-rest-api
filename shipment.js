const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/auth");

// Inline Mongoose model (move to models/ in full project)
const mongoose = require("mongoose");
const ShipmentSchema = new mongoose.Schema({
  trackingId:  { type: String, required: true, unique: true },
  origin:      { type: String, required: true },
  destination: { type: String, required: true },
  status:      { type: String, enum: ["pending", "in_transit", "delivered", "cancelled"], default: "pending" },
  weight:      { type: Number },
  volume:      { type: Number },
  vehicle:     { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle" },
  assignedAt:  { type: Date },
  deliveredAt: { type: Date },
  createdAt:   { type: Date, default: Date.now },
});
const Shipment = mongoose.models.Shipment || mongoose.model("Shipment", ShipmentSchema);

// ── GET /api/shipments — paginated list
router.get("/", verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 20, status, search } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (search) filter.$or = [
      { trackingId: { $regex: search, $options: "i" } },
      { origin: { $regex: search, $options: "i" } },
      { destination: { $regex: search, $options: "i" } },
    ];

    const [shipments, total] = await Promise.all([
      Shipment.find(filter).populate("vehicle", "plateNumber type").sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit)),
      Shipment.countDocuments(filter),
    ]);

    res.json({ shipments, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/shipments/:id
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const shipment = await Shipment.findById(req.params.id).populate("vehicle");
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });
    res.json(shipment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/shipments — create
router.post("/", verifyToken, async (req, res) => {
  try {
    const { origin, destination, weight, volume, vehicle } = req.body;
    const trackingId = `TRK-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    const shipment = await Shipment.create({ trackingId, origin, destination, weight, volume, vehicle });
    res.status(201).json({ message: "Shipment created", shipment });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ── PUT /api/shipments/:id/status — update status
router.put("/:id/status", verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const update = { status };
    if (status === "delivered") update.deliveredAt = new Date();

    const shipment = await Shipment.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });
    res.json({ message: "Status updated", shipment });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ── DELETE /api/shipments/:id — cancel
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const shipment = await Shipment.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });
    res.json({ message: "Shipment cancelled", shipment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
