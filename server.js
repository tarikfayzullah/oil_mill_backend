const express = require("express");
const connectDB = require("./db");
const rawMaterialRoutes = require("./routes/rawMaterial");

const app = express();
app.use(express.json());

// MongoDB connect call
connectDB();

app.get("/", (req, res) => {
  res.send("Oil Mill Backend is running...");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


app.use("/api/raw-materials", rawMaterialRoutes);
