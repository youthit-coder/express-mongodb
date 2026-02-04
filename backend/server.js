import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import studentRoutes from "./routes/student.routes.js";

// 🔹 env config
dotenv.config();

// 🔹 app initialize
const app = express();

// 🔹 CORS (frontend allow)
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// 🔹 JSON support
app.use(express.json());

// 🔹 routes
app.use("/api/students", studentRoutes);
app.get("/favicon.ico", (req, res) => res.status(204));

// 🔹 test route
app.get("/", (req, res) => {
  res.send("API running");
});

// 🔹 MongoDB connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB error:", err.message);
    process.exit(1);
  });

// 🔹 server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
0