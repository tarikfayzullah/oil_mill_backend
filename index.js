import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/oill_mill")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// Schema & Model
const rawMaterialSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  date: { type: Date, default: Date.now },
});

const RawMaterial = mongoose.model("RawMaterial", rawMaterialSchema);

// Routes
app.get("/", (req, res) => {
  res.send("🚀 Oil Mill Backend is running...");
});

// Save Raw Material
app.post("/api/rawmaterials", async (req, res) => {
  try {
    const { name, quantity } = req.body;
    const newMaterial = new RawMaterial({ name, quantity });
    await newMaterial.save();
    res.json({ message: "✅ Raw Material saved", data: newMaterial });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Raw Materials
app.get("/api/rawmaterials", async (req, res) => {
  try {
    const materials = await RawMaterial.find();
    res.json(materials);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
