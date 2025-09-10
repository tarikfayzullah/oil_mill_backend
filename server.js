import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/oil_mill", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error(err));

// Models
const RawMaterial = mongoose.model("RawMaterial", new mongoose.Schema({
  supplierName: String,
  supplierPhone: String,
  supplierAddress: String,
  materialName: String,
  quantity: Number
}));

const OilProduction = mongoose.model("OilProduction", new mongoose.Schema({
  date: String,
  rawUsed: Number,
  oilProduced: Number,
  mealProduced: Number,
  loss: Number
}));

// Routes
app.get("/", (req, res) => res.send("🚀 Backend Running"));

// Raw Material Routes
app.get("/api/raw-materials", async (req, res) => {
  const materials = await RawMaterial.find();
  res.json({ success: true, data: materials });
});

app.post("/api/raw-materials", async (req, res) => {
  const newMaterial = new RawMaterial(req.body);
  await newMaterial.save();
  res.json({ success: true, data: newMaterial });
});

// ✅ Delete Raw Material
app.delete("/api/raw-materials/:id", async (req, res) => {
  try {
    await RawMaterial.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Deletion failed" });
  }
});

// Oil Production Routes
app.get("/api/oil-production", async (req, res) => {
  const productions = await OilProduction.find();
  res.json({ success: true, data: productions });
});

app.post("/api/oil-production", async (req, res) => {
  const newProduction = new OilProduction(req.body);
  await newProduction.save();
  res.json({ success: true, data: newProduction });
});

// Oil Production DELETE (যদি দরকার হয়)
app.delete("/api/oil-production/:id", async (req, res) => {
  await OilProduction.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// Test Route
app.get("/test", (req, res) => res.json({ message: "Frontend to Backend OK" }));

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
