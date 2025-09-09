const express = require("express");
const RawMaterial = require("../models/RawMaterial");
const router = express.Router();

// New entry
router.post("/", async (req, res) => {
  try {
    const material = new RawMaterial(req.body);
    await material.save();
    res.json(material);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all entries
router.get("/", async (req, res) => {
  const materials = await RawMaterial.find();
  res.json(materials);
});

module.exports = router;
