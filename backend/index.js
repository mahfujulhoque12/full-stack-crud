import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import studentRoutes from "./routes/studentRoutes.js";
import desRoute from "./routes/desRoute.js";
import menuRoutes from "./routes/menuRoutes.js";
import houseRoute from "./routes/houseRoute.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/students", studentRoutes);
app.use("/des", desRoute);
app.use("/menu", menuRoutes);
app.use("/house", houseRoute);

// DB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => console.log("❌ DB Error:", err));
