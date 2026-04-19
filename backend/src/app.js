import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import fraudRoutes from "./routes/fraudRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/fraud", fraudRoutes);
app.use("/api/upload", uploadRoutes);

export default app;