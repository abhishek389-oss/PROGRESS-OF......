import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

// 1. .env फाइल लोड करें
dotenv.config();

const app = express();
app.use(express.json()); // JSON डेटा पढ़ने के लिए

// 2. MongoDB से कनेक्ट करें
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => console.log("✅ MongoDB से कनेक्ट हो गया!"))
  .catch((err) => {
    console.error("❌ MongoDB कनेक्शन एरर:", err);
    process.exit(1);
  });

// 3. डेटा सेव करने का ढांचा (Schema & Model)
const dataSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
  },
  { timestamps: true }
);

const DataModel = mongoose.model("Data", dataSchema);

// 4. डेटा सेव करने का रास्ता (POST API)
app.post("/save", async (req, res) => {
  try {
    const newData = await DataModel.create(req.body);
    res.status(201).json({ message: "डेटा सेव हो गया!", data: newData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. सेव किया हुआ डेटा देखने का रास्ता (GET API)
app.get("/data", async (req, res) => {
  try {
    const allData = await DataModel.find();
    res.json(allData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6. सर्वर चालू करें
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 सर्वर चल रहा है: http://localhost:${PORT}`);
});
