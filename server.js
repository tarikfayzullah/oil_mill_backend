import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = "oil_mill_secret"; // .env এ রাখা উচিত

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/oil_mill", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// ===== MODELS =====
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
const User = mongoose.model("User", userSchema);

const rawMaterialSchema = new mongoose.Schema({
  supplierName: String,
  supplierPhone: String,
  supplierAddress: String,
  materialName: String,
  quantity: Number,
  date: { type: Date, default: Date.now },
});
const RawMaterial = mongoose.model("RawMaterial", rawMaterialSchema);

const oilProductionSchema = new mongoose.Schema({
  date: String,
  rawUsed: Number,
  oilProduced: Number,
  mealProduced: Number,
  loss: Number,
  deficit: Number,
});
const OilProduction = mongoose.model("OilProduction", oilProductionSchema);

// ===== ROUTES =====

// Test
app.get("/", (req, res) => res.send("🚀 Backend Running"));
app.get("/test", (req, res) => res.json({ message: "Frontend to Backend OK" }));

// ---- AUTH ----
// Signup
app.post("/api/auth/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    user = new User({ name, email, password: hashedPassword });
    await user.save();

    res.json({ msg: "User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// ---- RAW MATERIAL ----
app.get("/api/raw-materials", async (req, res) => {
  try {
    const materials = await RawMaterial.find();
    res.json({ success: true, data: materials });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post("/api/raw-materials", async (req, res) => {
  try {
    const newMaterial = new RawMaterial(req.body);
    await newMaterial.save();
    res.json({ success: true, data: newMaterial });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete("/api/raw-materials/:id", async (req, res) => {
  try {
    await RawMaterial.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Deletion failed" });
  }
});

// ---- OIL PRODUCTION ----
app.get("/api/oil-production", async (req, res) => {
  try {
    const productions = await OilProduction.find();
    res.json({ success: true, data: productions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post("/api/oil-production", async (req, res) => {
  try {
    const newProduction = new OilProduction(req.body);
    await newProduction.save();
    res.json({ success: true, data: newProduction });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete("/api/oil-production/:id", async (req, res) => {
  try {
    await OilProduction.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Deletion failed" });
  }
});

// ===== START SERVER =====
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
